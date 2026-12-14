import { readFile, readdir, writeFile } from 'node:fs/promises'
import { extname, relative, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const publicRoot = resolve(root, 'public')
const sourcePages = ['index.html', 'menu/index.html', 'events/index.html', 'en/index.html', 'en/menu/index.html', 'en/events/index.html'].map((file) => resolve(root, file))
const walk = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true })
  const nested = await Promise.all(entries.map((entry) => {
    const path = resolve(directory, entry.name)
    return entry.isDirectory() ? walk(path) : [path]
  }))
  return nested.flat()
}

const script = `(() => {
  // Keep the production GA4 property free of preview and local traffic.
  if (window.location.hostname !== 'jumpwire.cn' || document.getElementById('jumpwire-gtm')) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());

  const analytics = document.createElement('script');
  analytics.async = true;
  analytics.id = 'jumpwire-gtm';
  analytics.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-5KM7DR2X';
  document.head.appendChild(analytics);
})();`

await writeFile(resolve(publicRoot, 'language-detection.js'), `${script}\n`)
const publicPages = (await walk(publicRoot)).filter((file) => extname(file) === '.html')
for (const file of new Set([...publicPages, ...sourcePages])) {
  let html = await readFile(file, 'utf8')
  if (html.includes('src="/language-detection.js"')) continue
  if (!/<\/head>/i.test(html)) throw new Error(`Missing </head> in ${relative(root, file)}`)
  html = html.replace(/<\/head>/i, '  <script src="/language-detection.js"></script>\n</head>')
  await writeFile(file, html)
}

console.log(`Ensured the analytics script is included on ${publicPages.length + sourcePages.length} page files.`)
