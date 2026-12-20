import { readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import {
  VENUE,
  events,
  englishEvents,
  fallbackBeers,
  englishFallbackBeers,
  whiskyMenu,
  nonAlcoholicMenu,
  faqItems,
  englishFaqItems,
  prices,
  beerDisplayName,
  beerStyleLabel,
  buildMenuSchema,
  buildEventsCollectionSchema,
} from '../src/site-data.js'

const root = resolve(import.meta.dirname, '..')

const esc = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')

const renderHeader = (english, currentPath) => {
  const switchHref = english
    ? currentPath.replace(/^\/en/, '') || '/'
    : `/en${currentPath === '/' ? '/' : currentPath}`
  return `<header><nav class="nav shell page-nav" aria-label="${english ? 'Main navigation' : '主导航'}"><a class="brand" href="${english ? '/en/' : '/'}" aria-label="${english ? 'JUMPWIRE home' : '返回九维首页'}"><img src="/brand-logo-jumpwire.png" alt="${english ? 'JUMPWIRE Craft Beer' : '九维精酿 Jumpwire'}" /><span>九维精酿<small>JUMPWIRE CRAFT BEER</small></span></a><div class="nav-links"><a href="${english ? '/en/' : '/'}">${english ? 'Home' : '首页'}</a><a href="${english ? '/en/menu/' : '/menu/'}">${english ? 'Menu' : '酒单'}</a><a href="${english ? '/en/events/' : '/events/'}">${english ? 'Events' : '活动'}</a><a href="${english ? '/en/notes/' : '/notes/'}">${english ? 'Notes' : '精酿笔记'}</a><a href="${english ? '/en/about/' : '/about/'}">${english ? 'About' : '关于九维'}</a><a href="${switchHref}">${english ? '中文' : 'EN'}</a></div></nav></header>`
}

const renderFooter = (english) =>
  `<footer class="site-footer shell"><span>${english ? 'A spark across dimensions' : '跳线更高维度'} · © 2026 九维精酿 JUMPWIRE</span><nav aria-label="${english ? 'Footer navigation' : '页脚导航'}"><a href="${english ? '/en/menu/' : '/menu/'}">${english ? 'Menu' : '酒单'}</a><a href="${english ? '/en/events/' : '/events/'}">${english ? 'Events' : '活动'}</a><a href="${english ? '/en/notes/' : '/notes/'}">${english ? 'Notes' : '精酿笔记'}</a><a href="${english ? '/en/about/' : '/about/'}">${english ? 'About' : '关于九维'}</a><a href="/llms.txt">LLMs.txt</a></nav></footer>`

const renderBeerRows = (beers, english) =>
  beers
    .map(
      (beer, index) =>
        `<div class="beer-row${index === 0 ? ' featured' : ''}"><span class="beer-no">${String(beer.tap).padStart(2, '0')}</span><div class="beer-info"><strong>${esc(beerDisplayName(beer, english))}</strong> <span>${esc(beerStyleLabel(beer, english))}</span></div><b>${esc(prices(beer.priceLarge, beer.priceMedium, english))}</b></div>`,
    )
    .join('')

const renderEventCards = (eventList, english) =>
  eventList
    .map(
      (event) =>
        `<article class="event-card"><div class="event-top"><span>${esc(event.type)}</span><b>${esc(event.date)}</b></div><h3>${event.href ? `<a href="${event.href}">${esc(event.title)}</a>` : esc(event.title)}</h3><p>${esc(event.text)}</p></article>`,
    )
    .join('')

const renderHomeZh = () => {
  const topFaqs = faqItems
    .slice(0, 5)
    .map(([q, a]) => `<article><h3>${esc(q)}</h3><p>${esc(a)}</p></article>`)
    .join('')
  return `${renderHeader(false, '/')}<main><section id="top" class="hero shell"><p class="eyebrow">GUANGZHOU · HAIZHU · OPENED MAY 2022</p><h1>九维精酿 JUMPWIRE</h1><p class="hero-intro">九维精酿 JUMPWIRE 是广州海珠汾阳里的一间精酿酒馆与文化空间，提供鲜酿啤酒、电影放映、音乐现场、人物对谈与社群活动。</p><p>地址：${esc(VENUE.addressZh)}（思神号文化创意园）。营业时间：${esc(VENUE.hoursZh)}。电话／微信：<a href="tel:${VENUE.phoneIntl}">${VENUE.phone}</a>。</p></section><section class="beer-section"><div class="beer-panel shell"><div class="beer-heading"><h2>今天喝什么？</h2><span>WHAT'S ON TAP FOR TODAY?</span></div><div class="beer-list">${renderBeerRows(fallbackBeers, false)}</div><p class="beer-note">酒头每日轮换，具体酒款、规格与价格以到店现场酒单为准。</p><a class="section-more" href="/menu/">查看完整酒单 ↗</a></div></section><section id="events" class="events shell"><div class="events-heading"><h2>近期与往期活动</h2><p>电影、音乐、人物对谈和一群愿意坐下来的朋友。</p></div><div class="event-grid">${renderEventCards(events, false)}</div><p><a class="section-more" href="/events/">查看全部活动 ↗</a> · <a href="/events/wo-you-ge-peng-you/">「我有一个朋友」人物对谈系列</a></p></section><section class="notes-preview shell"><h2>精酿笔记</h2><p>从水、麦芽、啤酒花与酵母到第一次点单，慢慢认识精酿风格与风味。</p><p><a href="/notes/what-is-craft-beer/">当我们喝精酿时，我们在喝什么？</a> · <a href="/notes/">浏览全部精酿笔记 ↗</a></p></section><section id="about" class="manifesto shell"><h2>九维 Jumpwire 是什么？</h2><p>九维 Jumpwire 于 2022 年 5 月在广州海珠汾阳里的岭南老宅开业。这里是一间精酿酒馆，也是一处文化空间和社群连接点。精酿是入口，老宅是容器，真正留下来的，是人与人之间发生的连接。</p><p><a href="/about/">了解九维故事、常见问题与交通指引 ↗</a></p></section><section class="home-faq shell"><h2>常见问题</h2>${topFaqs}</section></main>${renderFooter(false)}`
}

const renderHomeEn = () => {
  const topFaqs = englishFaqItems
    .slice(0, 5)
    .map(([q, a]) => `<article><h3>${esc(q)}</h3><p>${esc(a)}</p></article>`)
    .join('')
  return `${renderHeader(true, '/en/')}<main><section id="top" class="hero shell"><p class="eyebrow">GUANGZHOU · HAIZHU · OPENED MAY 2022</p><h1>JUMPWIRE Craft Beer</h1><p class="hero-intro">JUMPWIRE is a craft beer taproom and cultural space in Fenyangli, Haizhu, Guangzhou, bringing people together through fresh craft beer, film screenings, live music, conversations and community events.</p><p>Address: ${esc(VENUE.addressEn)} (Sishenhao Creative Park). Hours: ${esc(VENUE.hoursEn)}. Phone / WeChat: <a href="tel:${VENUE.phoneIntl}">${esc(VENUE.phoneDisplayEn)}</a>.</p></section><section class="beer-section"><div class="beer-panel shell"><div class="beer-heading"><h2>On Tap Today</h2><span>WHAT'S ON TAP FOR TODAY?</span></div><div class="beer-list">${renderBeerRows(englishFallbackBeers, true)}</div><p class="beer-note">Taps rotate regularly with fresh kegs. Serving sizes and pricing are subject to in-store availability.</p><a class="section-more" href="/en/menu/">View full menu ↗</a></div></section><section id="events" class="events shell"><div class="events-heading"><h2>Upcoming &amp; Past Events</h2><p>Films, music, conversations and friends ready to share a table.</p></div><div class="event-grid">${renderEventCards(englishEvents, true)}</div><p><a class="section-more" href="/en/events/">Explore all events ↗</a> · <a href="/en/events/wo-you-ge-peng-you/">A Friend of Mine conversation series</a></p></section><section class="notes-preview shell"><h2>Craft Beer Notes</h2><p>Explore craft beer styles, ingredients, flavour coordinates and practical ordering tips.</p><p><a href="/en/notes/what-is-craft-beer/">What Are We Drinking When We Drink Craft Beer?</a> · <a href="/en/notes/">Browse all craft beer notes ↗</a></p></section><section id="about" class="manifesto shell"><h2>What is JUMPWIRE?</h2><p>JUMPWIRE opened in May 2022 in a Lingnan heritage house in Fenyangli, Haizhu, Guangzhou. Craft beer is the beginning, the old house is the setting, and the connections between people keep the story going.</p><p><a href="/en/about/">About JUMPWIRE, FAQs &amp; transit directions ↗</a></p></section><section class="home-faq shell"><h2>Good to Know</h2>${topFaqs}</section></main>${renderFooter(true)}`
}

const renderMenuZh = () => {
  const whiskyRows = whiskyMenu
    .map((item) => `<div class="menu-page-item"><span>${esc(item.nameZh)}</span><strong>${esc(item.priceLabel)}</strong></div>`)
    .join('')
  const naRows = nonAlcoholicMenu
    .map((item) => `<div class="menu-page-item"><span>${esc(item.nameZh)}</span><strong>${esc(item.priceLabel)}</strong></div>`)
    .join('')
  return `${renderHeader(false, '/menu/')}<main class="menu-page"><div class="menu-page-inner"><header class="menu-page-header"><p class="eyebrow">JUMPWIRE · GUANGZHOU · HAIZHU</p><h1>九维精酿酒单</h1><p>九维精酿 JUMPWIRE 当日鲜酿酒单，包含 IPA、拉格、古斯、西打等多款精酿，以及整瓶威士忌和无酒精饮品。</p></header><section class="beer-section menu-beer-section"><div class="beer-panel"><div class="beer-heading"><h2>今天喝什么？</h2><span>WHAT'S ON TAP FOR TODAY?</span></div><div class="beer-list">${renderBeerRows(fallbackBeers, false)}</div><p class="beer-note">到店问问吧台，今天哪一款最适合你。</p></div></section><section class="menu-image-section"><h2>威士忌 · 整瓶</h2><p>700 ml 瓶装，店内饮用。调酒软饮另计。</p><div class="menu-page-list">${whiskyRows}</div></section><section class="menu-image-section"><h2>无酒精饮品</h2><div class="menu-page-list">${naRows}</div></section><p class="menu-page-note">地址：${esc(VENUE.addressZh)}。营业时间：${esc(VENUE.hoursZh)}。电话／微信：<a href="tel:${VENUE.phoneIntl}">${VENUE.phone}</a>。酒头、规格和价格会随当天供应情况变化，具体以到店酒单为准。</p><a class="menu-page-cta" href="/about/#visit">查看地址和营业时间</a></div></main>${renderFooter(false)}`
}

const renderMenuEn = () => {
  const whiskyRows = whiskyMenu
    .map((item) => `<div class="menu-page-item"><span>${esc(item.nameEn)}</span><strong>${esc(item.priceLabel)}</strong></div>`)
    .join('')
  const naRows = nonAlcoholicMenu
    .map((item) => `<div class="menu-page-item"><span>${esc(item.nameEn)}</span><strong>${esc(item.priceLabel)}</strong></div>`)
    .join('')
  return `${renderHeader(true, '/en/menu/')}<main class="menu-page"><div class="menu-page-inner"><header class="menu-page-header"><p class="eyebrow">JUMPWIRE · GUANGZHOU · HAIZHU</p><h1>Craft Beer Menu</h1><p>Rotating craft beer taps, full-bottle whisky and alcohol-free drinks at JUMPWIRE in Fenyangli, Haizhu, Guangzhou.</p></header><section class="beer-section menu-beer-section"><div class="beer-panel"><div class="beer-heading"><h2>On Tap Today</h2><span>WHAT'S ON TAP FOR TODAY?</span></div><div class="beer-list">${renderBeerRows(englishFallbackBeers, true)}</div><p class="beer-note">Ask the bar team what they would recommend today.</p></div></section><section class="menu-image-section"><h2>Whisky · Full Bottles</h2><p>700 ml bottles for in-store enjoyment. Mixers are charged separately.</p><div class="menu-page-list">${whiskyRows}</div></section><section class="menu-image-section"><h2>Non-alcoholic Drinks</h2><div class="menu-page-list">${naRows}</div></section><p class="menu-page-note">Address: ${esc(VENUE.addressEn)}. Hours: ${esc(VENUE.hoursEn)}. Phone / WeChat: <a href="tel:${VENUE.phoneIntl}">${esc(VENUE.phoneDisplayEn)}</a>. Taps, serving sizes and prices change with availability.</p><a class="menu-page-cta" href="/en/about/#visit">Location &amp; Opening Hours</a></div></main>${renderFooter(true)}`
}

const renderEventsZh = () =>
  `${renderHeader(false, '/events/')}<main class="events-page"><div class="events-page-inner"><header class="events-page-header"><p class="eyebrow">JUMPWIRE · EVENTS</p><h1>九维正在发生</h1><p>电影、音乐、人物对谈和一群愿意坐下来的朋友。</p></header><section class="events-heading events-page-heading"><h2>近期与往期活动</h2><p>酒馆不是背景，它就是故事的一部分。</p></section><a class="event-series-feature" href="/events/wo-you-ge-peng-you/"><div><span>FEATURED SERIES · VOL.01—06</span><h3>我有一个朋友</h3><p>从一次聊天开始，认识一个有趣的人，也认识他或她正在经历的世界。</p></div><strong>查看系列档案 ↗</strong></a><div class="event-grid">${renderEventCards(events, false)}</div><p class="events-page-note">活动地点：${esc(VENUE.addressZh)}。营业时间：${esc(VENUE.hoursZh)}。活动日期、嘉宾和报名安排以九维最新发布为准。<a href="/events/wo-you-ge-peng-you/">查看“我有一个朋友”系列档案</a></p><a class="events-page-cta" href="/about/#visit">查看到店信息</a></div></main>${renderFooter(false)}`

const renderEventsEn = () =>
  `${renderHeader(true, '/en/events/')}<main class="events-page"><div class="events-page-inner"><header class="events-page-header"><p class="eyebrow">JUMPWIRE · EVENTS</p><h1>Happening at JUMPWIRE</h1><p>Films, music, conversations and friends ready to share a table at JUMPWIRE in Haizhu, Guangzhou.</p></header><section class="events-heading events-page-heading"><h2>Upcoming &amp; Past Events</h2><p>The taproom is more than a backdrop. It is part of the story.</p></section><a class="event-series-feature" href="/en/events/wo-you-ge-peng-you/"><div><span>FEATURED SERIES · VOL.01—06</span><h3>A Friend of Mine</h3><p>Start with a conversation. Meet an interesting person and learn about the world they are living in.</p></div><strong>Explore the series ↗</strong></a><div class="event-grid">${renderEventCards(englishEvents, true)}</div><p class="events-page-note">Venue: ${esc(VENUE.addressEn)}. Hours: ${esc(VENUE.hoursEn)}. Dates, guests and registration details are subject to the latest JUMPWIRE announcements. <a href="/en/events/wo-you-ge-peng-you/">Explore A Friend of Mine</a></p><a class="events-page-cta" href="/en/about/#visit">Plan Your Visit</a></div></main>${renderFooter(true)}`

const ensureDiscoveryLinks = (html) => {
  let out = html
  const links = [
    '<link rel="ai-catalog" href="/.well-known/ai-catalog.json" />',
    '<link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Index" />',
  ]
  const missing = links.filter((tag) => !out.includes(tag.includes('ai-catalog') ? 'rel="ai-catalog"' : 'href="/llms.txt"'))
  if (missing.length) {
    out = out.replace(/<\/head>/i, `    ${missing.join('\n    ')}\n  </head>`)
  }
  return out
}

const upsertJsonLd = (html, schemaKey, schemaObj) => {
  const tag = `<script type="application/ld+json" data-schema="${schemaKey}">${JSON.stringify(schemaObj)}</script>`
  const re = new RegExp(`<script[^>]+data-schema=["']${schemaKey}["'][^>]*>[\\s\\S]*?<\\/script>`, 'i')
  if (re.test(html)) {
    return html.replace(re, tag)
  }
  return html.replace(/<\/head>/i, `    ${tag}\n  </head>`)
}

const replaceRootContent = (html, content) => {
  const rootPattern = /<div id="root">[\s\S]*?<\/div>\s*(?=<script\b)/i
  if (!rootPattern.test(html)) {
    throw new Error('Could not find <div id="root">...</div> before <script>')
  }
  return html.replace(rootPattern, `<div id="root">${content}</div>\n    `)
}

const pages = [
  { file: 'index.html', render: renderHomeZh },
  { file: 'en/index.html', render: renderHomeEn },
  { file: 'menu/index.html', render: renderMenuZh, schemaKey: 'menu', schema: buildMenuSchema(fallbackBeers, false) },
  { file: 'en/menu/index.html', render: renderMenuEn, schemaKey: 'menu-en', schema: buildMenuSchema(englishFallbackBeers, true) },
  { file: 'events/index.html', render: renderEventsZh, schemaKey: 'events-static', schema: buildEventsCollectionSchema(events, false) },
  { file: 'en/events/index.html', render: renderEventsEn, schemaKey: 'events-en-static', schema: buildEventsCollectionSchema(englishEvents, true) },
]

// Clean dist/ before build so stray Finder/iCloud conflict files can never linger.
await rm(resolve(root, 'dist'), { recursive: true, force: true })

for (const page of pages) {
  const fullPath = resolve(root, page.file)
  let html = await readFile(fullPath, 'utf8')
  html = ensureDiscoveryLinks(html)
  if (page.schemaKey && page.schema) {
    html = upsertJsonLd(html, page.schemaKey, page.schema)
  }
  html = replaceRootContent(html, page.render())
  await writeFile(fullPath, html, 'utf8')
}

console.log(`Prerendered ${pages.length} main entry pages into #root.`)
