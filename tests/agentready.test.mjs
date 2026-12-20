import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { test } from 'node:test'

const root = resolve(import.meta.dirname, '..')
const dist = resolve(root, 'dist')
const functionsDir = resolve(root, 'functions')

function walk(dir) {
  const results = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    results.push({ full, name: entry.name, isDir: entry.isDirectory() })
    if (entry.isDirectory()) results.push(...walk(full))
  }
  return results
}

function visibleText(html) {
  const stripped = html
    .replace(/<(script|style|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return stripped
}

test('zero stray conflict (* 2.* / * 3.*) files in dist/ and functions/', () => {
  for (const dir of [dist, functionsDir]) {
    if (!existsSync(dir)) continue
    const offenders = walk(dir)
      .filter(({ name }) => / [23](\.|$)/.test(name))
      .map(({ full }) => relative(root, full))
    assert.deepEqual(offenders, [], `Found stray conflict files: ${offenders.join(', ')}`)
  }
})

test('discovery files exist and /.well-known/ai-catalog.json is valid', () => {
  for (const rel of ['robots.txt', 'sitemap.xml', 'llms.txt', '.well-known/ai-catalog.json', '_headers']) {
    assert.ok(existsSync(join(dist, rel)), `Missing dist/${rel}`)
  }
  const catalog = JSON.parse(readFileSync(join(dist, '.well-known/ai-catalog.json'), 'utf8'))
  assert.equal(catalog.version, '1.0')
  assert.equal(catalog.site?.url, 'https://jumpwire.cn/')
  assert.ok(Array.isArray(catalog.resources) && catalog.resources.length >= 2)
  assert.ok(catalog.resources.some((r) => r.rel === 'llms-txt' && r.url === 'https://jumpwire.cn/llms.txt'))

  const headers = readFileSync(join(dist, '_headers'), 'utf8')
  assert.match(headers, /Link:\s*<\/\.well-known\/ai-catalog\.json>; rel="ai-catalog"/)
  assert.match(headers, /Content-Type:\s*application\/json; charset=utf-8/)
  assert.doesNotMatch(headers, /\/jbm/i, '_headers must not touch /jbm')
})

test('functions/_middleware.js leaves /jbm untouched', () => {
  const mw = readFileSync(join(functionsDir, '_middleware.js'), 'utf8')
  assert.doesNotMatch(mw, /\/jbm/i)
})

test('prerendered main pages have > 400 chars visible text outside <script>/<style>/<noscript>', () => {
  const mainPages = [
    'index.html',
    'en/index.html',
    'menu/index.html',
    'en/menu/index.html',
    'events/index.html',
    'en/events/index.html',
  ]
  for (const rel of mainPages) {
    const html = readFileSync(join(dist, rel), 'utf8')
    const vis = visibleText(html)
    assert.ok(vis.length > 400, `${rel} visible text too short (${vis.length} chars)`)
    assert.doesNotMatch(html, /<noscript>/i, `${rel} should not wrap prerendered content in <noscript>`)
    assert.match(html, /<a\s+[^>]*href="\/llms\.txt"/i, `${rel} missing footer /llms.txt link`)
  }

  // Menu pages must expose explicit CNY prices in initial HTML (AR-READ-11)
  for (const rel of ['menu/index.html', 'en/menu/index.html']) {
    const html = readFileSync(join(dist, rel), 'utf8')
    assert.match(visibleText(html), /¥48/, `${rel} missing visible ¥48 price`)
    assert.match(html, /"@type":"Menu"/, `${rel} missing Menu JSON-LD`)
  }
})

test('about pages have no collapsed <details> elements', () => {
  for (const rel of ['about/index.html', 'en/about/index.html']) {
    const html = readFileSync(join(dist, rel), 'utf8')
    const detailsTags = html.match(/<details\b[^>]*>/gi) || []
    assert.ok(detailsTags.length > 0, `${rel} expected <details> elements`)
    for (const tag of detailsTags) {
      assert.match(tag, /\bopen\b/i, `${rel} has collapsed details tag: ${tag}`)
    }
  }
})

test('all non-404, non-stub HTML pages have valid JSON-LD, non-SVG og:image, and discovery links', () => {
  const excluded = new Set(['404.html', 'faq/index.html', 'visit/index.html'])
  const htmlFiles = walk(dist)
    .filter(({ isDir, name }) => !isDir && name.endsWith('.html'))
    .map(({ full }) => relative(dist, full))
    .filter((rel) => !excluded.has(rel) && !rel.includes('google'))

  assert.ok(htmlFiles.length >= 90, `Expected >= 90 HTML pages, got ${htmlFiles.length}`)

  for (const rel of htmlFiles) {
    const html = readFileSync(join(dist, rel), 'utf8')

    // Discovery links
    assert.ok(html.includes('rel="ai-catalog"'), `${rel} missing rel="ai-catalog"`)
    assert.ok(html.includes('/llms.txt'), `${rel} missing /llms.txt link`)

    // Valid JSON-LD
    const ldMatches = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
    assert.ok(ldMatches.length > 0, `${rel} missing JSON-LD`)
    for (const m of ldMatches) {
      assert.doesNotThrow(() => JSON.parse(m[1].trim()), `${rel} has invalid JSON-LD`)
    }

    // Non-SVG og:image and twitter:image
    const ogImg = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)
    assert.ok(ogImg, `${rel} missing og:image`)
    assert.ok(!ogImg[1].toLowerCase().split('?')[0].endsWith('.svg'), `${rel} uses SVG og:image: ${ogImg[1]}`)

    for (const m of html.matchAll(/<meta[^>]+(?:og:image|twitter:image)[^>]+content=["']([^"']+)["']/gi)) {
      assert.ok(!m[1].toLowerCase().split('?')[0].endsWith('.svg'), `${rel} uses SVG social image: ${m[1]}`)
    }
  }
})
