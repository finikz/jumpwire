import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import {
  events,
  englishEvents,
  fallbackBeers,
  englishFallbackBeers,
  whiskyMenu,
  nonAlcoholicMenu,
  faqItems,
  otherFaqItems,
  englishFaqItems,
  englishOtherFaqItems,
  prices,
  beerDisplayName,
  beerStyleLabel,
  buildEventSchema,
  buildMenuSchema,
} from './site-data.js'

const isEnglishPath = () => window.location.pathname === '/en' || window.location.pathname.startsWith('/en/')

const useTapBeers = () => {
  const [tapBeers, setTapBeers] = useState(isEnglishPath() ? englishFallbackBeers : fallbackBeers)

  useEffect(() => {
    let active = true
    const loadTapBeers = async () => {
      try {
        const response = await fetch('/jbm/api/public/taps', { cache: 'no-store' })
        if (!response.ok) throw new Error('tap list unavailable')
        const payload = await response.json()
        if (active && payload.success && Array.isArray(payload.data)) setTapBeers(payload.data)
      } catch {
        // 保留基础酒单，避免经营系统暂时不可用时官网出现空白。
      }
    }
    loadTapBeers()
    const timer = window.setInterval(loadTapBeers, 60000)
    return () => { active = false; window.clearInterval(timer) }
  }, [])

  return tapBeers
}

// FAQ 只在首页展示，结构化数据也只放在首页。
const useFaqSchema = (english = false) => {
  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.dataset.schema = 'faq-home'
    const faq = english ? [...englishFaqItems, ...englishOtherFaqItems] : [...faqItems, ...otherFaqItems]
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
    })
    document.head.appendChild(script)
    return () => script.remove()
  }, [english])
}

function PageNav({ english = false }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return <header><nav className="nav shell page-nav">
    <a className="brand" href={english ? '/en/' : '/'} aria-label={english ? 'JUMPWIRE home' : '返回九维首页'}>
      <img src="/brand-logo-jumpwire.png" alt={english ? 'JUMPWIRE Craft Beer' : '九维精酿 Jumpwire'} />
      <span>九维精酿<small>JUMPWIRE CRAFT BEER</small></span>
    </a>
    <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? (english ? 'Close menu' : '关闭菜单') : (english ? 'Open menu' : '打开菜单')}>{menuOpen ? '×' : english ? 'MENU' : '菜单'}</button>
    <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
      <a href={english ? '/en/' : '/'}>{english ? 'Home' : '首页'}</a><a href={english ? '/en/menu/' : '/menu/'}>{english ? 'Menu' : '酒单'}</a><a href={english ? '/en/events/' : '/events/'}>{english ? 'Events' : '活动'}</a><a href={english ? '/en/notes/' : '/notes/'}>{english ? 'Notes' : '精酿笔记'}</a>
      <a href={english ? window.location.pathname.replace(/^\/en/, '') || '/' : `/en${window.location.pathname === '/' ? '/' : window.location.pathname}`}>{english ? '中文' : 'EN'}</a>
    </div>
  </nav></header>
}

function SiteFooter({ english = false }) {
  return <footer className="site-footer shell"><span>{english ? 'A spark across dimensions' : '跳线更高维度'} · © {new Date().getFullYear()} 九维精酿 JUMPWIRE</span><nav aria-label={english ? 'Footer navigation' : '页脚导航'}><a href={english ? '/en/menu/' : '/menu/'}>{english ? 'Menu' : '酒单'}</a><a href={english ? '/en/events/' : '/events/'}>{english ? 'Events' : '活动'}</a><a href={english ? '/en/notes/' : '/notes/'}>{english ? 'Notes' : '精酿笔记'}</a><a href={english ? '/en/about/' : '/about/'}>{english ? 'About' : '关于九维'}</a><a href="/llms.txt">LLMs.txt</a></nav></footer>
}

function VisitSection({ english = false }) {
  const [copied, setCopied] = useState(false)

  const copyWeChat = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText('18529200506')
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = '18529200506'
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        textarea.remove()
      }
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      // fallback
    }
  }

  return (
    <section id="visit" className="visit shell">
      <div className="visit-card">
        <div>
          <div className="section-label">05 / COME BY</div>
          <h2>{english ? <>Come by<br /><em>tonight.</em></> : <>今晚，<br /><em>来坐坐。</em></>}</h2>
        </div>
        <div className="visit-details">
          <p className="address">
            {english ? (
              <>No. 5 Fenyangli,<br />Nantian Road, Haizhu District,<br />Guangzhou</>
            ) : (
              <>广州市海珠区<br />南田路汾阳里 5 号</>
            )}
          </p>
          <div className="visit-actions">
            <button
              type="button"
              className={`visit-btn ${copied ? 'copied' : ''}`}
              onClick={copyWeChat}
              aria-label={english ? 'Copy WeChat ID 18529200506' : '复制微信 18529200506'}
            >
              {copied
                ? (english ? 'WeChat ID Copied ✓' : '已复制微信号 18529200506 ✓')
                : (english ? 'Copy WeChat: 18529200506' : '复制微信：18529200506')}
            </button>
            <a className="visit-btn" href="tel:+8618529200506">
              {english ? 'Call: 185 2920 0506' : '电话拨打 18529200506'}
            </a>
            <a
              className="visit-btn"
              href="https://www.amap.com/search?query=%E4%B9%9D%E7%BB%B4Jumpwire%E7%B2%BE%E9%85%BF%E5%95%A4%E9%85%92&amp;city=440100"
              target="_blank"
              rel="noreferrer"
            >
              {english ? 'Open Map' : '高德地图导航'} <span>↗</span>
            </a>
          </div>
          <p className="muted">
            {english ? (
              <>Sunday–Thursday: 8 pm–2 am<br />Friday–Saturday: 8 pm–3 am<br />Events, menu and hours may change. Please check with us before your visit.</>
            ) : (
              <>营业时间：周日至周四 20:00—02:00<br />周五、周六 20:00—03:00<br />活动、菜单与营业安排，以现场为准。</>
            )}
          </p>
          <figure className="section-photo visit-photo">
            <img loading="lazy" decoding="async" src="/images/home-visit.webp?v=20260903b" alt={english ? 'The evening space inside JUMPWIRE' : '九维酒馆内的夜晚空间'} />
            <figcaption>{english ? 'Come and sit a while in Fenyangli.' : '来汾阳里坐坐。'}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

function MenuPage() {
  const tapBeers = useTapBeers()

  useEffect(() => {
    document.title = '九维精酿酒单｜JUMPWIRE 广州海珠'
    const schema = document.head.querySelector('script[data-schema="menu"]')
    schema?.remove()
    if (!tapBeers.length) return undefined

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.dataset.schema = 'menu'
    script.textContent = JSON.stringify(buildMenuSchema(tapBeers, false))
    document.head.appendChild(script)
    return () => script.remove()
  }, [tapBeers])

  return <>
    <PageNav />
    <main className="menu-page">
      <div className="menu-page-inner">
        <header className="menu-page-header"><p className="eyebrow">JUMPWIRE · GUANGZHOU · HAIZHU</p><h1>九维精酿酒单</h1><p>从清爽到浓郁，让每一次举杯都不重复。</p></header>
        <section className="beer-section menu-beer-section">
          <div className="beer-panel">
            <div className="beer-heading"><h2>今天喝什么？</h2><span>WHAT'S ON TAP FOR TODAY?</span></div>
            <div className="beer-list">
              {tapBeers.length > 0 ? tapBeers.map((beer, index) => (
                <div className={`beer-row ${index === 0 ? 'featured' : ''}`} key={`${beer.tap}-${beer.name}`}>
                  <span className="beer-no">{String(beer.tap).padStart(2, '0')}</span>
                  <div className="beer-info"><strong>{beer.name}</strong>{' '}<span>{beerStyleLabel(beer)}</span></div>
                  <b>{prices(beer.priceLarge, beer.priceMedium) || '在售'}</b>
                </div>
              )) : <p className="beer-empty">今天暂未上酒头，欢迎到店询问。</p>}
            </div>
            <p className="beer-note">到店问问吧台，今天哪一款最适合你。</p>
          </div>
        </section>
        <section className="menu-image-section">
          <h2>威士忌 · 整瓶</h2>
          <p>700 ml 瓶装，店内饮用。调酒软饮另计。</p>
          <div className="menu-page-list">
            {whiskyMenu.map((item) => (
              <div className="menu-page-item" key={item.nameEn}><span>{item.nameZh}</span><strong>{item.priceLabel}</strong></div>
            ))}
          </div>
          <img loading="lazy" decoding="async" src="/menu/whisky.webp" alt="九维精酿威士忌酒单" style={{ marginTop: '24px' }} />
        </section>
        <section className="menu-image-section">
          <h2>无酒精饮品</h2>
          <div className="menu-page-list">
            {nonAlcoholicMenu.map((item) => (
              <div className="menu-page-item" key={item.nameEn}><span>{item.nameZh}</span><strong>{item.priceLabel}</strong></div>
            ))}
          </div>
          <img loading="lazy" decoding="async" src="/menu/non-alcoholic.webp" alt="九维精酿无酒精饮品酒单" style={{ marginTop: '24px' }} />
        </section>
        <p className="menu-page-note">酒头、规格和价格会随当天供应情况变化，具体以到店酒单为准。</p>
        <a className="menu-page-cta" href="/about/#visit">查看地址和营业时间</a>
      </div>
    </main>
    <SiteFooter />
  </>
}

function EventsPage() {
  const [loadedEvents, setLoadedEvents] = useState([])
  const [expandedEvent, setExpandedEvent] = useState(null)

  useEffect(() => {
    let active = true
    const loadEvents = async () => {
      // 当前活动数据来自页面配置；替换为接口后，Schema 会继续等待此状态更新。
      const data = await Promise.resolve(events)
      if (active) setLoadedEvents(data)
    }
    loadEvents()
    return () => { active = false }
  }, [])

  useEffect(() => {
    document.title = '九维活动｜电影、音乐与人物对谈｜JUMPWIRE'
    const oldScript = document.head.querySelector('script[data-schema="events"]')
    oldScript?.remove()
    // Event 结构化数据必须有 startDate，没有具体日期的系列活动不输出。
    const datedEvents = loadedEvents.filter((event) => event.startDate)
    if (datedEvents.length === 0) return undefined

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.dataset.schema = 'events'
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': datedEvents.map(buildEventSchema),
    })
    document.head.appendChild(script)
    return () => script.remove()
  }, [loadedEvents])

  return <>
    <PageNav />
    <main className="events-page">
      <div className="events-page-inner">
      <header className="events-page-header"><p className="eyebrow">JUMPWIRE · EVENTS</p><h1>九维正在发生</h1><p>电影、音乐、人物对谈和一群愿意坐下来的朋友。</p></header>
      <div className="scene-gallery events-page-gallery">
        <figure className="scene-feature"><img loading="lazy" decoding="async" src="/images/jumpwire-event.webp?v=20260903b" alt="九维酒馆里的现场活动与观众" /><figcaption>电影、音乐、对谈，和一群愿意坐下来的朋友。</figcaption></figure>
        <div className="scene-stack">
          <figure><img loading="lazy" decoding="async" src="/images/jumpwire-about.webp?v=20260903b" alt="九维酒馆里多人聚会的现场" /><figcaption>一屋子的人，正在交换各自的夜晚。</figcaption></figure>
          <figure><img loading="lazy" decoding="async" src="/images/jumpwire-live.webp?v=20260903b" alt="九维酒馆里的吉他现场" /><figcaption>音乐让空间继续向外生长。</figcaption></figure>
        </div>
      </div>
      <div className="events-heading events-page-heading"><h2>近期与往期活动</h2><p>酒馆不是背景，<br />它就是故事的一部分。</p></div>
      <a className="event-series-feature" href="/events/wo-you-ge-peng-you/">
        <div><span>FEATURED SERIES · VOL.01—06</span><h3>我有一个朋友</h3><p>从一次聊天开始，认识一个有趣的人，也认识他或她正在经历的世界。</p></div>
        <strong>查看系列档案 ↗</strong>
      </a>
      <div className="event-grid">
        {loadedEvents.map((event, index) => {
          const expanded = expandedEvent === index
          const expandable = event.images.length > 0
          const toggle = () => expandable && setExpandedEvent(expanded ? null : index)
          return <article className={`event-card ${expanded ? 'expanded' : ''} ${expandable ? 'expandable' : ''}`} key={event.title} role={expandable ? 'button' : undefined} tabIndex={expandable ? '0' : undefined} aria-expanded={expandable ? expanded : undefined} onClick={toggle} onKeyDown={(e) => { if (expandable && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle() } }}>
            <div className="event-top"><span>{event.type}</span><b>{event.date}</b></div>
            <img loading="lazy" decoding="async" className="event-cover" src={`${event.cover}?v=20260911`} alt={`${event.title}系列最新活动封面`} />
            <h3>{event.title}</h3><p>{event.text}</p>
            {expanded && <div className="event-images">{event.images.map((image) => <img loading="lazy" decoding="async" key={image} src={`${image}?v=20260911`} alt={`${event.title}活动图片`} />)}</div>}
            {expandable && <span className="event-arrow">{expanded ? '−' : '+'}</span>}
          </article>
        })}
      </div>
      <p className="events-page-note">活动日期、嘉宾和报名安排以九维最新发布为准。<a href="/events/wo-you-ge-peng-you/">查看“我有一个朋友”系列档案</a></p>
      <a className="events-page-cta" href="/about/#visit">查看到店信息</a>
    </div>
    </main>
    <SiteFooter />
  </>
}

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const tapBeers = useTapBeers()
  const [expandedEvent, setExpandedEvent] = useState(null)
  useFaqSchema()

  useEffect(() => {
    document.title = '九维精酿｜Jumpwire'
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <header>
        <nav className="nav shell">
          <a className="brand" href="/" aria-label="返回首页">
            <img src="/brand-logo-jumpwire.png" alt="九维精酿 Jumpwire Logo" />
            <span>九维精酿<small>JUMPWIRE CRAFT BEER</small></span>
          </a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? '关闭菜单' : '打开菜单'}>{menuOpen ? '×' : '菜单'}</button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="/">首页</a><a href="/menu/">酒单</a><a href="/events/">活动</a><a href="/notes/">精酿笔记</a><a href="/en/">EN</a>
          </div>
        </nav>
      </header>

      <main>
        <section id="top" className="hero shell">
          <div className="hero-copy reveal">
            <p className="eyebrow">GUANGZHOU · HAIZHU · OPENED MAY 2022</p>
            <h1>九维精酿<br /><em>JUMPWIRE</em></h1>
            <p className="hero-intro">一个精酿与文化交汇的空间。精酿啤酒、音乐、电影、文化社交和社群活动。</p>
            <button className="arrow-button" onClick={() => scrollTo('events')}>往下看 <span>↓</span></button>
          </div>
          <div className="hero-visual reveal delay-1" aria-hidden="true">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="hero-mark"><img src="/brand-logo-jumpwire.png" alt="九维精酿 Jumpwire Logo" /></div>
            <div className="hero-caption">A SMALL PLACE<br />FOR BIG TASTES</div>
          </div>
        </section>

      <section className="beer-section">
        <div className="beer-panel shell">
          <div className="beer-heading"><h2>今天喝什么？</h2><span>WHAT'S ON TAP FOR TODAY?</span></div>
          <div className="beer-list">
            {tapBeers.length > 0 ? tapBeers.map((beer, index) => (
              <div className={`beer-row ${index === 0 ? 'featured' : ''}`} key={`${beer.tap}-${beer.name}`}>
                <span className="beer-no">{String(beer.tap).padStart(2, '0')}</span>
                <div className="beer-info"><strong>{beer.name}</strong>{' '}<span>{beerStyleLabel(beer)}</span></div>
                <b>{prices(beer.priceLarge, beer.priceMedium) || '在售'}</b>
              </div>
            )) : <p className="beer-empty">今天暂未上酒头，欢迎到店询问。</p>}
          </div>
          <p className="beer-note">酒头每日轮换，部分酒头换桶调试中；到店问问吧台，今天哪一款最适合你。</p>
          <a className="section-more" href="/menu/">点击查看更多 <span>↗</span></a>
        </div>
      </section>

      <section id="events" className="events shell">
        <div className="section-label">01 / WHAT'S HAPPENING</div>
        <div className="scene-heading"><h2>正在发生</h2><p>精酿是入口，<br /><em>相遇在现场发生。</em></p></div>
        <div className="scene-gallery">
          <figure className="scene-feature"><img loading="lazy" decoding="async" src="/images/jumpwire-event.webp?v=20260903b" alt="九维酒馆里的现场活动与观众" /><figcaption>电影、音乐、对谈，和一群愿意坐下来的朋友。</figcaption></figure>
          <div className="scene-stack">
            <figure><img loading="lazy" decoding="async" src="/images/jumpwire-about.webp?v=20260903b" alt="九维酒馆里多人聚会的现场" /><figcaption>一屋子的人，正在交换各自的夜晚。</figcaption></figure>
            <figure><img loading="lazy" decoding="async" src="/images/jumpwire-live.webp?v=20260903b" alt="九维酒馆里的吉他现场" /><figcaption>音乐让空间继续向外生长。</figcaption></figure>
          </div>
        </div>
        <div className="events-heading"><h2>近期与往期活动</h2><p>酒馆不是背景，<br />它就是故事的一部分。</p></div>
        <div className="event-grid">
          {events.map((event, index) => {
            const expanded = expandedEvent === index
            const expandable = event.images.length > 0
            const toggle = () => expandable && setExpandedEvent(expanded ? null : index)
            return <article className={`event-card ${expanded ? 'expanded' : ''} ${expandable ? 'expandable' : ''}`} key={event.title} role={expandable ? 'button' : undefined} tabIndex={expandable ? '0' : undefined} aria-expanded={expandable ? expanded : undefined} onClick={toggle} onKeyDown={(e) => { if (expandable && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle() } }}>
              <div className="event-top"><span>{event.type}</span><b>{event.date}</b></div>
              <img loading="lazy" decoding="async" className="event-cover" src={`${event.cover}?v=20260909`} alt={`${event.title}系列最新活动封面`} />
              <h3>{event.title}</h3><p>{event.text}</p>
              {expanded && <div className="event-images">{event.images.map((image) => <img loading="lazy" decoding="async" key={image} src={`${image}?v=20260909`} alt={`${event.title}活动图片`} />)}</div>}
              {expandable && <span className="event-arrow">{expanded ? '−' : '+'}</span>}
            </article>
          })}
        </div>
        <a className="section-more" href="/events/">点击查看更多 <span>↗</span></a>
      </section>

      <section className="notes-preview shell" aria-labelledby="notes-preview-title">
        <div className="notes-preview-heading">
          <div><div className="section-label">JUMPWIRE / CRAFT BEER NOTES</div><h2 id="notes-preview-title">精酿笔记</h2></div>
        </div>
        <a className="notes-feature" href="/notes/what-is-craft-beer/">
          <div className="notes-feature-visual"><img loading="lazy" decoding="async" src="/notes/what-is-craft-beer-cover.webp" alt="金色啤酒杯与麦芽、啤酒花的酒吧静物" /></div>
          <div className="notes-feature-copy"><span>精酿入门 · 2026.09.14</span><h3>当我们喝精酿时，我们在喝什么？</h3><p>水、麦芽、啤酒花与酵母，如何一起写下一杯酒的风味？不必背术语，先认识这支酿造乐队。</p><b>阅读笔记 <span>→</span></b></div>
        </a>
        <a className="section-more" href="/notes/">点击查看更多 <span>↗</span></a>
      </section>

      <section id="about" className="manifesto shell">
        <div className="section-label">02 / ABOUT JUMPWIRE</div>
        <div className="manifesto-grid">
          <h2>九维 Jumpwire<br /><span>是什么？</span></h2>
          <div className="manifesto-text"><p>九维 Jumpwire 于 2022 年 5 月在广州海珠汾阳里的岭南老宅开业。这里是一间精酿酒馆，也是一处文化空间和社群连接点；我们用精酿、电影、音乐、对谈和活动，让不同的人在同一个夜晚坐到一起。</p><p>精酿是入口，老宅是容器，真正留下来的，是人与人之间发生的连接。</p></div>
        </div>
        <figure className="section-photo manifesto-photo"><img loading="lazy" decoding="async" src="/images/home-manifesto.webp?v=20260903d" alt="九维酒馆内的放映现场与观众" /><figcaption>一场放映，让陌生人坐到同一间屋子里。</figcaption></figure>
        <div className="principles"><article><span>01</span><h3>精酿发酵</h3><p>从清爽到浓郁，让每一次举杯都不重复。</p></article><article><span>02</span><h3>文化发生</h3><p>电影、音乐、对谈和一张愿意留人的桌子。</p></article><article><span>03</span><h3>跨界连接</h3><p>让不同领域的人在同一个夜晚交换灵感。</p></article></div>
      </section>

      <section className="season-section shell">
        <div className="season-mark">SEASON<br /><span>HOUSE</span></div>
        <div className="season-copy"><div className="section-label">03 / THE NAME & THE PLACE</div><h2>为什么叫<br /><em>九维 Jumpwire？</em></h2><p>“九维”是多维空间，也接近“久违”的重逢：不同兴趣、不同职业、不同生活方式的人，在这里重新见面、开始认识。</p><p>Jumpwire 是电子电路里的跳线。一次跳接，可能带来意想不到的声音效果；人与人之间的交流也一样，一杯精酿、一场电影、一次聊天，都可能让新的想法突然通电。</p><p>九维位于广州海珠区南田路汾阳里 5 号的思神号文化创意园。青砖、巷子和老宅的尺度，给每个人留出自己的夜晚节奏。</p></div>
        <figure className="section-photo season-photo"><img loading="lazy" decoding="async" src="/images/home-season.webp?v=20260903b" alt="九维酒馆内的座位与夜晚氛围" /><figcaption>旧屋的尺度，留给每个人自己的节奏。</figcaption></figure>
      </section>

      <section className="jumpwire-section"><div className="shell jumpwire-grid"><div><div className="section-label">04 / THE METHOD</div><h2>跳线，<br /><em>更高维度。</em></h2></div><div className="jumpwire-copy"><p>在九维，精酿从来不只是风味与酒精，而是打开对话的引信。做设计、写代码、搞音乐、做学术的人，因为一杯好酒坐在同一张长桌边，行业与身份的边界在这里自然消融。</p><p>从深夜的即兴闲聊到《我有一个朋友》人物对谈，从独立电影放映到现场音乐，跳线的意义，就是让原本平行的生活轨道突然产生交集与火花。</p><p className="jumpwire-quote">“跳线更高维度”——把精酿变成入口，把相遇变成方法。</p></div></div><figure className="section-photo jumpwire-photo shell"><img loading="lazy" decoding="async" src="/images/home-jumpwire.webp?v=20260903b" alt="通往九维酒馆的汾阳里巷道" /><figcaption>穿过汾阳里的巷子，新的连接从这里开始。</figcaption></figure></section>

      <VisitSection />

      <section className="home-faq shell" aria-labelledby="home-faq-title">
        <div className="home-faq-intro"><div className="section-label">06 / FAQ</div><h2 id="home-faq-title">常见问题</h2><p>关于精酿、活动、地址和今晚来坐坐，先从这里找到答案。</p></div>
        <div className="home-faq-list">{faqItems.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}</summary><p>{answer}</p></details>)}<details className="home-faq-group"><summary>其他问题</summary><div className="home-faq-group-list">{otherFaqItems.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></details></div>
      </section>
    </main>

    <SiteFooter />
  </>
  )
}

function EnglishMenuPage() {
  const tapBeers = useTapBeers()

  useEffect(() => {
    document.title = 'Craft Beer Menu | JUMPWIRE, Haizhu Guangzhou'
    document.head.querySelector('script[data-schema="menu-en"]')?.remove()
    if (!tapBeers.length) return undefined

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.dataset.schema = 'menu-en'
    script.textContent = JSON.stringify(buildMenuSchema(tapBeers, true))
    document.head.appendChild(script)
    return () => script.remove()
  }, [tapBeers])

  return <>
    <PageNav english />
    <main className="menu-page">
      <div className="menu-page-inner">
        <header className="menu-page-header"><p className="eyebrow">JUMPWIRE · GUANGZHOU · HAIZHU</p><h1>Craft Beer Menu</h1><p>See what’s on tap at JUMPWIRE in Fenyangli, Haizhu, Guangzhou.</p></header>
        <section className="beer-section menu-beer-section"><div className="beer-panel">
          <div className="beer-heading"><h2>On Tap Today</h2><span>WHAT'S ON TAP FOR TODAY?</span></div>
          <div className="beer-list">{tapBeers.length > 0 ? tapBeers.map((beer, index) => <div className={`beer-row ${index === 0 ? 'featured' : ''}`} key={`${beer.tap}-${beer.name}`}><span className="beer-no">{String(beer.tap).padStart(2, '0')}</span><div className="beer-info"><strong>{beerDisplayName(beer, true)}</strong>{' '}<span>{beerStyleLabel(beer, true)}</span></div><b>{prices(beer.priceLarge, beer.priceMedium, true) || 'Available'}</b></div>) : <p className="beer-empty">No beers are currently on tap. Please ask our team.</p>}</div>
          <p className="beer-note">Ask the bar team what they would recommend today.</p>
        </div></section>
        <section className="menu-image-section"><h2>Whisky · Full Bottles</h2><p>700 ml bottles for in-store enjoyment. Mixers are charged separately.</p><div className="menu-page-list">{whiskyMenu.map((item) => <div className="menu-page-item" key={item.nameEn}><span>{item.nameEn}</span><strong>{item.priceLabel}</strong></div>)}</div></section>
        <section className="menu-image-section"><h2>Non-alcoholic Drinks</h2><div className="menu-page-list">{nonAlcoholicMenu.map((item) => <div className="menu-page-item" key={item.nameEn}><span>{item.nameEn}</span><strong>{item.priceLabel}</strong></div>)}</div></section>
        <p className="menu-page-note">Taps, serving sizes and prices change with availability. Please check the in-store menu for today’s selection.</p>
        <a className="menu-page-cta" href="/en/about/#visit">Location & Opening Hours</a>
      </div>
    </main>
    <SiteFooter english />
  </>
}

function EnglishEventsPage() {
  const [expandedEvent, setExpandedEvent] = useState(null)

  useEffect(() => { document.title = 'Events | JUMPWIRE Guangzhou' }, [])

  return <>
    <PageNav english />
    <main className="events-page">
      <div className="events-page-inner">
        <header className="events-page-header"><p className="eyebrow">JUMPWIRE · EVENTS</p><h1>Happening at JUMPWIRE</h1><p>Films, music, conversations and friends ready to share a table.</p></header>
        <div className="scene-gallery events-page-gallery"><figure className="scene-feature"><img loading="lazy" decoding="async" src="/images/jumpwire-event.webp?v=20260903b" alt="Guests at a live event in the JUMPWIRE taproom" /><figcaption>Films, music, conversations and a room full of people.</figcaption></figure><div className="scene-stack"><figure><img loading="lazy" decoding="async" src="/images/jumpwire-about.webp?v=20260903b" alt="Friends gathering in the JUMPWIRE taproom" /><figcaption>A room of people sharing their evenings.</figcaption></figure><figure><img loading="lazy" decoding="async" src="/images/jumpwire-live.webp?v=20260903b" alt="Live guitar performance at JUMPWIRE" /><figcaption>Music lets the room grow beyond its walls.</figcaption></figure></div></div>
        <div className="events-heading events-page-heading"><h2>Upcoming & Past Events</h2><p>The taproom is more than a backdrop.<br />It is part of the story.</p></div>
        <a className="event-series-feature" href="/en/events/wo-you-ge-peng-you/"><div><span>FEATURED SERIES · VOL.01—06</span><h3>A Friend of Mine</h3><p>Start with a conversation. Meet an interesting person and learn about the world they are living in.</p></div><strong>Explore the series ↗</strong></a>
        <div className="event-grid">{englishEvents.map((event, index) => { const expanded = expandedEvent === index; const expandable = event.images.length > 0; const toggle = () => expandable && setExpandedEvent(expanded ? null : index); return <article className={`event-card ${expanded ? 'expanded' : ''} ${expandable ? 'expandable' : ''}`} key={event.title} role={expandable ? 'button' : undefined} tabIndex={expandable ? '0' : undefined} aria-expanded={expandable ? expanded : undefined} onClick={toggle} onKeyDown={(e) => { if (expandable && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle() } }}><div className="event-top"><span>{event.type}</span><b>{event.date}</b></div><img loading="lazy" decoding="async" className="event-cover" src={`${event.cover}?v=20260911`} alt={`${event.title} event cover`} /><h3>{event.title}</h3><p>{event.text}</p>{expanded && <div className="event-images">{event.images.map((image) => <img loading="lazy" decoding="async" key={image} src={`${image}?v=20260911`} alt={`${event.title} event photo`} />)}</div>}{expandable && <span className="event-arrow">{expanded ? '−' : '+'}</span>}</article> })}</div>
        <p className="events-page-note">Dates, guests and registration details are subject to the latest JUMPWIRE announcements. <a href="/en/events/wo-you-ge-peng-you/">Explore A Friend of Mine</a></p>
        <a className="events-page-cta" href="/en/about/#visit">Plan Your Visit</a>
      </div>
    </main>
    <SiteFooter english />
  </>
}

function EnglishHomePage() {
  const tapBeers = useTapBeers()
  const [expandedEvent, setExpandedEvent] = useState(null)
  useFaqSchema(true)

  useEffect(() => { document.title = 'JUMPWIRE Craft Beer | Guangzhou Haizhu' }, [])

  return <>
    <PageNav english />
    <main>
      <section id="top" className="hero shell"><div className="hero-copy reveal"><p className="eyebrow">GUANGZHOU · HAIZHU · OPENED MAY 2022</p><h1>Craft Beer<br /><em>JUMPWIRE</em></h1><p className="hero-intro">A meeting place for craft beer and culture. Find fresh beer, music, films, conversations and community events.</p><a className="arrow-button" href="#events">Explore <span>↓</span></a></div><div className="hero-visual reveal delay-1" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-mark"><img src="/brand-logo-jumpwire.png" alt="JUMPWIRE Craft Beer Logo" /></div><div className="hero-caption">A SMALL PLACE<br />FOR BIG TASTES</div></div></section>
      <section className="beer-section"><div className="beer-panel shell"><div className="beer-heading"><h2>On Tap Today</h2><span>WHAT'S ON TAP FOR TODAY?</span></div><div className="beer-list">{tapBeers.length > 0 ? tapBeers.map((beer, index) => <div className={`beer-row ${index === 0 ? 'featured' : ''}`} key={`${beer.tap}-${beer.name}`}><span className="beer-no">{String(beer.tap).padStart(2, '0')}</span><div className="beer-info"><strong>{beerDisplayName(beer, true)}</strong>{' '}<span>{beerStyleLabel(beer, true)}</span></div><b>{prices(beer.priceLarge, beer.priceMedium, true) || 'Available'}</b></div>) : <p className="beer-empty">No beers are currently on tap. Please ask our team.</p>}</div><p className="beer-note">Taps rotate regularly with fresh kegs. Ask our bar team what they recommend today.</p><a className="section-more" href="/en/menu/">View the menu <span>↗</span></a></div></section>
      <section id="events" className="events shell"><div className="section-label">01 / WHAT'S HAPPENING</div><div className="scene-heading"><h2>Happening Here</h2><p>Craft beer is the beginning.<br /><em>Connections happen in person.</em></p></div><div className="scene-gallery"><figure className="scene-feature"><img loading="lazy" decoding="async" src="/images/jumpwire-event.webp?v=20260903b" alt="Guests at a JUMPWIRE event" /><figcaption>Films, music, conversations and friends ready to share a table.</figcaption></figure><div className="scene-stack"><figure><img loading="lazy" decoding="async" src="/images/jumpwire-about.webp?v=20260903b" alt="Friends meeting at JUMPWIRE" /><figcaption>A room of people sharing their evenings.</figcaption></figure><figure><img loading="lazy" decoding="async" src="/images/jumpwire-live.webp?v=20260903b" alt="Live music at JUMPWIRE" /><figcaption>Music lets the room grow beyond its walls.</figcaption></figure></div></div><div className="events-heading"><h2>Events at JUMPWIRE</h2><p>The taproom is more than a backdrop.<br />It is part of the story.</p></div><div className="event-grid">{englishEvents.map((event, index) => { const expanded = expandedEvent === index; const expandable = event.images.length > 0; const toggle = () => expandable && setExpandedEvent(expanded ? null : index); return <article className={`event-card ${expanded ? 'expanded' : ''} ${expandable ? 'expandable' : ''}`} key={event.title} role={expandable ? 'button' : undefined} tabIndex={expandable ? '0' : undefined} aria-expanded={expandable ? expanded : undefined} onClick={toggle} onKeyDown={(e) => { if (expandable && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle() } }}><div className="event-top"><span>{event.type}</span><b>{event.date}</b></div><img loading="lazy" decoding="async" className="event-cover" src={`${event.cover}?v=20260909`} alt={`${event.title} event cover`} /><h3>{event.title}</h3><p>{event.text}</p>{expanded && <div className="event-images">{event.images.map((image) => <img loading="lazy" decoding="async" key={image} src={`${image}?v=20260909`} alt={`${event.title} event photo`} />)}</div>}{expandable && <span className="event-arrow">{expanded ? '−' : '+'}</span>}</article> })}</div><a className="section-more" href="/en/events/">More events <span>↗</span></a></section>
      <section className="notes-preview shell" aria-labelledby="notes-preview-title"><div className="notes-preview-heading"><div><div className="section-label">JUMPWIRE / CRAFT BEER NOTES</div><h2 id="notes-preview-title">Craft Beer Notes</h2></div></div><a className="notes-feature" href="/en/notes/what-is-craft-beer/"><div className="notes-feature-visual"><img loading="lazy" decoding="async" src="/notes/what-is-craft-beer-cover.webp" alt="A golden beer with malt and hops" /></div><div className="notes-feature-copy"><span>CRAFT BEER BASICS · SEP 14, 2026</span><h3>What Are We Drinking When We Drink Craft Beer?</h3><p>How do water, malt, hops and yeast shape a beer’s flavour? Start with the brewing band, no jargon required.</p><b>Read the note <span>→</span></b></div></a><a className="section-more" href="/en/notes/">Explore all notes <span>↗</span></a></section>
      <section id="about" className="manifesto shell"><div className="section-label">02 / ABOUT JUMPWIRE</div><div className="manifesto-grid"><h2>What is<br /><span>JUMPWIRE?</span></h2><div className="manifesto-text"><p>JUMPWIRE opened in May 2022 in a Lingnan heritage house in Fenyangli, Haizhu, Guangzhou. It is a craft beer taproom, cultural space and community hub where people come together over craft beer, films, music, conversations and events.</p><p>Craft beer is the beginning. The old house is the setting. What stays with us is the connection between people.</p></div></div><figure className="section-photo manifesto-photo"><img loading="lazy" decoding="async" src="/images/home-manifesto.webp?v=20260903d" alt="A film screening and audience at JUMPWIRE" /><figcaption>A screening brings strangers into the same room.</figcaption></figure><div className="principles"><article><span>01</span><h3>Craft, Fermented</h3><p>From crisp to full-bodied, every pour brings something different.</p></article><article><span>02</span><h3>Culture, In Motion</h3><p>Films, music, conversations and a table that makes room for people.</p></article><article><span>03</span><h3>Connections, Across Fields</h3><p>People from different worlds exchange ideas in the same room.</p></article></div></section>
      <section className="season-section shell"><div className="season-mark">SEASON<br /><span>HOUSE</span></div><div className="season-copy"><div className="section-label">03 / THE NAME & THE PLACE</div><h2>Why<br /><em>JUMPWIRE?</em></h2><p>“Nine Dimensions” suggests many ways of seeing the world. In Chinese, it also sounds like “long time no see”—a reunion between people with different interests, professions and ways of life.</p><p>A jump wire connects parts of an electronic circuit. One connection can bring an unexpected signal to life. People work the same way: a beer, a film or a conversation can spark a new idea.</p><p>JUMPWIRE is in Sishenhao Creative Park at No. 5 Fenyangli, Nantian Road, Haizhu District, Guangzhou. The old lanes and Lingnan house leave room for everyone to find their own pace.</p></div><figure className="section-photo season-photo"><img loading="lazy" decoding="async" src="/images/home-season.webp?v=20260903b" alt="The evening atmosphere inside JUMPWIRE" /><figcaption>An old house leaves room for everyone’s own rhythm.</figcaption></figure></section>
      <section className="jumpwire-section"><div className="shell jumpwire-grid"><div><div className="section-label">04 / THE METHOD</div><h2>Connect.<br /><em>Go Further.</em></h2></div><div className="jumpwire-copy"><p>At JUMPWIRE, craft beer is more than a drink—it is a catalyst for conversation. Designers, developers, musicians, and thinkers share the same wooden table, where professional boundaries naturally melt away.</p><p>From late-night chats to impromptu live sets, from our “A Friend of Mine” conversations to indie film screenings, a jump wire bridges parallel lives, sparking ideas that wouldn't have met anywhere else.</p><p className="jumpwire-quote">“A spark across dimensions.” Let craft beer open the door and connection show the way.</p></div></div><figure className="section-photo jumpwire-photo shell"><img loading="lazy" decoding="async" src="/images/home-jumpwire.webp?v=20260903b" alt="The lane leading to JUMPWIRE in Fenyangli" /><figcaption>Walk through Fenyangli. A new connection could start here.</figcaption></figure></section>
      <VisitSection english />
      <section className="home-faq shell" aria-labelledby="home-faq-title"><div className="home-faq-intro"><div className="section-label">06 / FAQ</div><h2 id="home-faq-title">Good to Know</h2><p>Find answers about the beer, events, location and planning a visit.</p></div><div className="home-faq-list">{englishFaqItems.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}</summary><p>{answer}</p></details>)}<details className="home-faq-group"><summary>More questions</summary><div className="home-faq-group-list">{englishOtherFaqItems.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></details></div></section>
    </main>
    <SiteFooter english />
  </>
}

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (path === '/en/menu') return <EnglishMenuPage />
  if (path === '/en/events') return <EnglishEventsPage />
  if (path.startsWith('/en')) return <EnglishHomePage />
  if (path === '/menu') return <MenuPage />
  if (path === '/event' || path === '/events') return <EventsPage />
  return <HomePage />
}

createRoot(document.getElementById('root')).render(<App />)
