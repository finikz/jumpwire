import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import vm from 'node:vm'

const source = readFileSync(new URL('../public/language-detection.js', import.meta.url), 'utf8')
function simulate(hostname, runs = 1) {
  const scripts = []
  const document = {
    getElementById: id => scripts.find(script => script.id === id),
    createElement: () => ({}),
    head: {appendChild: script => scripts.push(script)},
  }
  const window = {location: {hostname}}
  const context = vm.createContext({ window, document })
  for (let n = 0; n < runs; n++) vm.runInContext(source, context)
  return { scripts, window }
}

test('official host starts the existing GTM container just once', () => {
  const {scripts, window} = simulate('jumpwire.cn', 2)
  assert.equal(scripts.length, 1)
  assert.equal(scripts[0].id, 'jumpwire-gtm')
  assert.equal(scripts[0].src, 'https://www.googletagmanager.com/gtm.js?id=GTM-5KM7DR2X')
  assert.equal(window.dataLayer.filter(e => e.event === 'gtm.js').length, 1)
})

test('preview hosts and local development do not start production GA4', () => {
  for(const host of ['jumpwire.pages.dev','a1b2c3.jumpwire.pages.dev','localhost','127.0.0.1','www.jumpwire.cn','jumpwire.cn.example.org']) {
    const {scripts, window} = simulate(host)
    assert.equal(scripts.length, 0, host)
    assert.equal(window.dataLayer, undefined, host)
  }
})
