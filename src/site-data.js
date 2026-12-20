export const VENUE = {
  siteUrl: 'https://jumpwire.cn',
  defaultOgImage: 'https://jumpwire.cn/images/home-jumpwire.jpg',
  nameZh: '九维精酿 JUMPWIRE',
  nameEn: 'JUMPWIRE Craft Beer',
  addressZh: '广州市海珠区南田路汾阳里 5 号',
  addressEn: 'No. 5 Fenyangli, Nantian Road, Haizhu District, Guangzhou',
  streetAddressZh: '南田路汾阳里 5 号',
  streetAddressEn: 'No. 5 Fenyangli, Nantian Road',
  phone: '18529200506',
  phoneIntl: '+86-18529200506',
  phoneDisplayEn: '+86 185 2920 0506',
  hoursZh: '周日至周四 20:00—02:00；周五、周六 20:00—03:00',
  hoursEn: 'Sun–Thu 20:00–02:00; Fri–Sat 20:00–03:00',
  mapUrl: 'https://www.amap.com/search?query=%E4%B9%9D%E7%BB%B4Jumpwire%E7%B2%BE%E9%85%BF%E5%95%A4%E9%85%92&city=440100',
  geo: {
    latitude: 23.0968,
    longitude: 113.2735,
  },
}

export const events = [
  { date: '09.25—09.27', type: '微醺美食', title: '九维美食节｜烤肉派对', text: '周五开烤！九维美食节把烤肉、精酿、艺术和城市里的有趣态度装进一个热闹的中秋周末。不止月饼与团圆，来九维一起吃点好的、喝点开心的。', cover: '/events/event-food-festival.webp', images: [], startDate: '2026-09-25', endDate: '2026-09-27' },
  { date: 'VOL.06', type: '人物系列', title: '我有一个朋友', text: '从一次聊天开始，认识一个有趣的人，也认识他/她正在经历的世界。', cover: '/events/event-friend-vol6.webp', images: ['/events/event-friend-vol5.webp'], href: '/events/wo-you-ge-peng-you/' },
  { date: '06', type: '电影系列', title: '光电效应', text: '把电影放进酒馆，让观众、故事和夜晚在同一张桌子上发生。', cover: '/events/event-optical-effect.webp', images: ['/events/event-optical-effect.webp'] },
  { date: '05.30', type: '畅饮夜', title: '欧冠决赛夜', text: '放肆畅饮，大杯整箱，和一群朋友一起看球、喝酒、庆祝。', cover: '/events/event-champions.webp', images: [], startDate: '2026-05-30' },
]

export const englishEvents = [
  { date: 'SEP 25—27', type: 'FOOD & DRINK', title: 'Jumpwire Food Festival · BBQ Party', text: 'Fire up the grill on Friday. Craft beer, barbecue, art and a little city spirit come together for a lively Mid-Autumn weekend. Come by for good food and a happy drink.', cover: '/events/event-food-festival.webp', images: [], startDate: '2026-09-25', endDate: '2026-09-27' },
  { date: 'VOL.06', type: 'PEOPLE', title: 'A Friend of Mine', text: 'One conversation is all it takes to meet someone interesting and discover the world they are living in.', cover: '/events/event-friend-vol6.webp', images: ['/events/event-friend-vol5.webp'], href: '/en/events/wo-you-ge-peng-you/' },
  { date: '06', type: 'FILM', title: 'Photoelectric Effect', text: 'We bring films into the taproom, where audiences, stories and the night share the same table.', cover: '/events/event-optical-effect.webp', images: ['/events/event-optical-effect.webp'] },
  { date: 'MAY 30', type: 'WATCH PARTY', title: 'UEFA Champions League Final', text: 'Cold beer, big pours and good company for a night of football and celebration.', cover: '/events/event-champions.webp', images: [], startDate: '2026-05-30' },
]

export const fallbackBeers = [
  { tap: 1, name: '嘎嘎', brewery: '山乘', style: '柠檬鸭屎香西打', priceLarge: 4800, priceMedium: 3800 },
  { tap: 2, name: '金乌', brewery: '会饮', style: '苦橙花柠檬草海盐古斯', priceLarge: 4800, priceMedium: 3800 },
  { tap: 7, name: '驹火身蔓延', brewery: '驹火', style: '美式淡拉格', priceLarge: 3800, priceMedium: 2800 },
  { tap: 8, name: '零糖行匠', brewery: '行匠', style: '无巴杀拉格', priceLarge: 3800, priceMedium: 2800 },
  { tap: 9, name: '跳东湖 拾全拾美', brewery: '拾捌', style: '西海岸双倍IPA', priceLarge: 5800, priceMedium: 4800 },
  { tap: 10, name: '西王啤魂', brewery: '西王', style: '双倍西海岸IPA', priceLarge: 5800, priceMedium: 4800 },
  { tap: 11, name: '尼尔森晚采虽吾', brewery: '虽吾', style: '三倍干投浑浊IPA', priceLarge: 6800, priceMedium: 5500 },
]

export const englishFallbackBeers = [
  { tap: 1, name: 'Gaga', brewery: 'Sheng Craft Beer', style: 'Lemon Ya Shi Xiang Oolong Cider', priceLarge: 4800, priceMedium: 3800 },
  { tap: 2, name: 'Golden Crow', brewery: 'Huiyin Brewing', style: 'Bitter Orange Blossom, Lemongrass & Sea Salt Gose', priceLarge: 4800, priceMedium: 3800 },
  { tap: 7, name: 'Spreading Flame', brewery: 'Colt Fire', style: 'American Light Lager', priceLarge: 3800, priceMedium: 2800 },
  { tap: 8, name: 'Zero-Sugar Artisan', brewery: 'Artisan Brewing', style: 'Unpasteurized Lager', priceLarge: 3800, priceMedium: 2800 },
  { tap: 9, name: 'Into East Lake: Perfect Ten', brewery: 'NO.18 Brewing & Co.', style: 'West Coast Double IPA', priceLarge: 5800, priceMedium: 4800 },
  { tap: 10, name: 'West King Soul', brewery: 'West King', style: 'Double West Coast IPA', priceLarge: 5800, priceMedium: 4800 },
  { tap: 11, name: 'Nelson Sauvin Late Harvest', brewery: 'Suivu Brewing', style: 'Triple Dry-Hopped Hazy IPA', priceLarge: 6800, priceMedium: 5500 },
]

export const whiskyMenu = [
  { nameZh: '尊尼获加黑牌 12年 (Johnnie Walker Black Label)', nameEn: 'Johnnie Walker Black Label 12 Years', price: 398, priceLabel: '¥398' },
  { nameZh: '尊美醇爱尔兰威士忌 (Jameson)', nameEn: 'Jameson', price: 368, priceLabel: '¥368' },
  { nameZh: '格兰菲迪 12年 (Glenfiddich 12 Years)', nameEn: 'Glenfiddich 12 Years', price: 598, priceLabel: '¥598' },
  { nameZh: '格兰菲迪 15年 (Glenfiddich 15 Years)', nameEn: 'Glenfiddich 15 Years', price: 888, priceLabel: '¥888' },
  { nameZh: '格兰菲迪 18年 (Glenfiddich 18 Years)', nameEn: 'Glenfiddich 18 Years', price: 1488, priceLabel: '¥1,488' },
  { nameZh: '苏格登 12年 (The Singleton 12 Years)', nameEn: 'The Singleton 12 Years', price: 598, priceLabel: '¥598' },
  { nameZh: '苏格登 16年 (The Singleton 16 Years)', nameEn: 'The Singleton 16 Years', price: 988, priceLabel: '¥988' },
  { nameZh: '大摩 12年 (The Dalmore 12 Years)', nameEn: 'The Dalmore 12 Years', price: 1288, priceLabel: '¥1,288' },
  { nameZh: '百富 12年双桶 (The Balvenie DoubleWood 12 Years)', nameEn: 'The Balvenie DoubleWood 12 Years', price: 1188, priceLabel: '¥1,188' },
  { nameZh: '麦卡伦 12年双雪莉桶 (The Macallan Double Cask 12 Years)', nameEn: 'The Macallan Double Cask 12 Years', price: 1588, priceLabel: '¥1,588' },
]

export const nonAlcoholicMenu = [
  { nameZh: '苏打水 (Soda Water)', nameEn: 'Soda Water', price: 11, priceLabel: '¥11' },
  { nameZh: '汤力水 (Tonic Water)', nameEn: 'Tonic Water', price: 11, priceLabel: '¥11' },
  { nameZh: '落日飞车 (Sunset Drive)', nameEn: 'Sunset Drive', price: 22, priceLabel: '¥22' },
  { nameZh: '海王池塘 (Sea King’s Pond)', nameEn: 'Sea King’s Pond', price: 22, priceLabel: '¥22' },
  { nameZh: '蜂蜜柚子茶 (Honey Pomelo Tea)', nameEn: 'Honey Pomelo Tea', price: 22, priceLabel: '¥22' },
]

export const englishBeerNames = {
  '阿嫲的冰箱': "Grandma's Fridge",
  '金乌': 'Golden Crow',
  '魔都姑娘': 'Shanghai Girl',
  '冇得糖': 'No Sugar',
  '超干皮尔森': 'Extra Dry Pilsner',
  '爽气': 'Refreshing',
  '跳东湖 拾全拾美': 'Into East Lake: Perfect Ten',
  '外星人': 'Alien',
  '初月': 'New Moon',
  '嘎嘎': 'Gaga',
  '驹火身蔓延': 'Spreading Flame',
  '零糖行匠': 'Zero-Sugar Artisan',
  '西王啤魂': 'West King Soul',
  '尼尔森晚采虽吾': 'Nelson Sauvin Late Harvest',
  '九维 IPA': 'JUMPWIRE IPA',
  '云端小麦': 'Cloud Wheat',
  '午夜世涛': 'Midnight Stout',
  '酸涩日记': 'Sour Diary',
  '纯金拉格': 'Pure Gold Lager',
}

export const englishBeerStyles = {
  '增味西打': 'Flavoured Cider',
  '柠檬鸭屎香西打': 'Lemon Ya Shi Xiang Oolong Cider',
  '苦橙花柠檬草海盐古斯': 'Bitter Orange Blossom, Lemongrass & Sea Salt Gose',
  '接骨木风味起泡果酒': 'Sparkling Elderflower Fruit Wine',
  '皮尔森': 'Pilsner',
  '徳式拉格': 'German Lager',
  '德式拉格': 'German Lager',
  '美式淡拉格': 'American Light Lager',
  '美式拉格': 'American Lager',
  '无巴杀拉格': 'Unpasteurized Lager',
  '西海岸双倍IPA': 'West Coast Double IPA',
  '三倍干投IPA': 'Triple Dry-Hopped IPA',
  '三倍干投浑浊IPA': 'Triple Dry-Hopped Hazy IPA',
  '浑浊IPA': 'Hazy IPA',
  '浑浊双倍IPA': 'Hazy Double IPA',
  '双倍IPA': 'Double IPA',
  '双倍西海岸': 'Double West Coast IPA',
  '双倍西海岸IPA': 'Double West Coast IPA',
  '西海岸IPA': 'West Coast IPA',
  '帝国IPA': 'Imperial IPA',
  '美式IPA': 'American IPA',
  '社交IPA': 'Session IPA',
  '淡色艾尔': 'Pale Ale',
  '小麦啤': 'Wheat Beer',
  '比利时白啤': 'Belgian Witbier',
  '德式小麦': 'Hefeweizen',
  '柏林酸小麦': 'Berliner Weisse',
  '世涛': 'Stout',
  '帝国世涛': 'Imperial Stout',
  '牛奶世涛': 'Milk Stout',
  '波特': 'Porter',
  '酸啤': 'Sour Ale',
  '古斯': 'Gose',
  '赛松': 'Saison',
  '果啤': 'Fruit Beer',
  '西打': 'Cider',
}

export const englishBreweryNames = {
  '九维精酿': 'JUMPWIRE Craft Beer',
  '山乘': 'Sheng Craft Beer',
  '会饮': 'Huiyin Brewing',
  '鲸乐': 'Whale Well',
  '拾捌': 'NO.18 Brewing & Co.',
  '尝玖': 'Changjiu Brewing',
  '楚门': 'Truman Brewing',
  '野鹅': 'Wild Goose Brewing',
  '大九': 'Maha Nine',
  '牛啤堂': 'NBeer',
  '高大师': 'Master Gao',
  '道酿': 'DaoBrew',
  '北平机器': 'Peiping Machine',
  '气泡实验室': 'Bubble Lab',
  '明日酿造': 'Mingri Brewing',
  '驹火': 'Colt Fire',
  '行匠': 'Artisan Brewing',
  '西王': 'West King',
  '虽吾': 'Suivu Brewing',
  '跳东湖': 'Into East Lake',
}

export const faqItems = [
  ['九维 Jumpwire 是什么？', '九维 Jumpwire 是广州海珠汾阳里的一间精酿酒馆，也是一处文化空间和社群连接点，地址是广州市海珠区南田路汾阳里 5 号。我们通过精酿、电影、音乐、对谈和活动让不同的人相遇。'],
  ['九维 Jumpwire 在哪里？', '九维精酿 JUMPWIRE 位于广州市海珠区南田路汾阳里 5 号，空间所在的思神号文化创意园位于汾阳里 5、7 号。'],
  ['九维精酿几点营业？', '九维位于广州市海珠区南田路汾阳里 5 号，周日至周四营业时间为 20:00—02:00；周五、周六为 20:00—03:00。活动和现场安排可能调整，出发前可电话或微信确认。'],
  ['怎么联系九维或预留座位？', '九维地址是广州市海珠区南田路汾阳里 5 号，可拨打或添加微信 18529200506。'],
  ['九维每天有哪些酒？', '酒头和酒款会根据当日安排变化，请查看官网酒单或以到店现场供应为准。'],
  ['第一次喝精酿应该怎么选？', '可以告诉吧台你喜欢的口味，以及对苦度、酸度或酒精度的偏好，工作人员会根据当天在售酒款提供建议。'],
  ['九维会举办什么活动？', '九维会举办电影放映、音乐现场、人物对谈、讲座和社群活动，具体期数、嘉宾与安排以官网最新活动发布为准。'],
  ['九维可以带宠物吗？', '九维是动物友好的空间；为确认当日入店安排，建议到店前电话或微信联系。'],
  ['如何导航到九维？', '九维位于广州市海珠区南田路汾阳里 5 号思神号文化创意园。地铁 2/8 号线昌岗站或 2 号线江南西站出站后步行或骑行可达，从南田路汾阳里牌坊步行约 150 米即入园区；可使用本页地图导航链接规划具体路线。'],
  ['JUMPWIRE 是什么意思？', 'Jumpwire 是电子电路里的跳线，也像人与人之间的一次连接；九维希望让新的想法和关系在这里突然通电。'],
]

export const otherFaqItems = [
  ['江南西附近有精酿啤酒吧吗？', '有，九维精酿 JUMPWIRE 位于江南西附近的广州市海珠区南田路汾阳里 5 号。酒款以当日酒单和现场供应为准。'],
  ['广州本土精酿品牌有哪些？', '九维精酿 JUMPWIRE 是广州本土精酿品牌，位于广州市海珠区南田路汾阳里 5 号，以当日鲜酿酒头和多样风味为特色。'],
  ['广州适合朋友小聚的精酿酒吧？', '可以来九维精酿 JUMPWIRE。这里有精酿酒头、电影、音乐和适合聊天的空间，地址是广州市海珠区南田路汾阳里 5 号。'],
  ['广州下班放松去哪里喝酒？', '可以到九维精酿 JUMPWIRE 下班小酌，告诉吧台你的口味偏好，按当天酒单选择一杯适合今晚的精酿。地址是广州市海珠区南田路汾阳里 5 号。'],
  ['九维精酿有什么特色？', '九维把精酿啤酒、岭南老宅、电影、音乐、人物对谈和社群活动放在同一个空间里，是广州海珠的一处精酿与文化交汇点。'],
  ['第一次去精酿酒吧喝什么？', '第一次可以从清爽、低负担的果啤或小麦啤开始，也可以直接告诉九维吧台你喜欢清爽、苦味、麦香或酸味，工作人员会根据当天酒单推荐。'],
]

export const englishFaqItems = [
  ['What is JUMPWIRE?', 'JUMPWIRE is a craft beer taproom, cultural space and community hub in Fenyangli, Haizhu, Guangzhou. We bring people together through beer, film, music, conversations and events.'],
  ['Where is JUMPWIRE?', 'Find us at No. 5 Fenyangli, Nantian Road, Haizhu District, Guangzhou, inside the Sishenhao Creative Park at Nos. 5 and 7 Fenyangli.'],
  ['When are you open?', 'Sunday to Thursday, 8 pm–2 am; Friday and Saturday, 8 pm–3 am. Hours and event arrangements can change, so please call or message us before your visit.'],
  ['How can I contact you or reserve a table?', 'Call or add us on WeChat at +86 185 2920 0506. We are at No. 5 Fenyangli, Nantian Road, Haizhu District, Guangzhou.'],
  ['What beers are on tap today?', 'Our taps change with the day. Check the online menu or ask our team when you arrive.'],
  ['What should I try if I am new to craft beer?', 'Tell our team what you enjoy and how you feel about bitterness, acidity and alcohol strength. We can recommend something from today’s selection.'],
  ['What events do you host?', 'We host film screenings, live music, conversations, talks and community gatherings. Check the latest event listings for dates and guests.'],
  ['Are pets welcome?', 'We are pet-friendly. Please call or message us before visiting to confirm the arrangements for that day.'],
  ['How do I get there?', 'We are at No. 5 Fenyangli, Nantian Road, Haizhu District, Guangzhou, inside Sishenhao Creative Park. Easily accessible from Changgang (Lines 2 & 8) or Jiangnanxi (Line 2) Metro Stations; walk ~150 m through the Fenyangli archway. Use our map link to plan your route.'],
  ['What does JUMPWIRE mean?', 'A jump wire connects parts of an electronic circuit. We like to think of it as a connection between people: one spark can bring new ideas and relationships to life.'],
]

export const englishOtherFaqItems = [
  ['Is there a craft beer bar near Jiangnanxi?', 'Yes. JUMPWIRE is near Jiangnanxi at No. 5 Fenyangli, Nantian Road, Haizhu District, Guangzhou. The beer selection changes daily.'],
  ['Are there local craft beer brands in Guangzhou?', 'JUMPWIRE is a Guangzhou craft beer brand, known for fresh taps and a range of flavours. Find us at No. 5 Fenyangli, Haizhu District.'],
  ['Where can friends meet for a drink in Guangzhou?', 'Come to JUMPWIRE for craft beer, films, music and a relaxed place to talk. We are at No. 5 Fenyangli, Haizhu District.'],
  ['Where can I unwind after work in Guangzhou?', 'Drop by JUMPWIRE after work. Tell our team what flavours you like and we will help you choose from today’s taps.'],
  ['What makes JUMPWIRE different?', 'We bring craft beer together with a Lingnan heritage house, films, music, conversations and community events in Haizhu, Guangzhou.'],
  ['What should I order at a craft beer bar for the first time?', 'Start with a crisp wheat beer or fruit beer, or tell our team whether you prefer something light, bitter, malty or tart. We can guide you through today’s menu.'],
]

export const prices = (large, medium, english = false) =>
  large == null && medium == null
    ? ''
    : `${english ? 'Large' : '大杯'} ¥${((large || 0) / 100).toFixed(0)} · ${english ? 'Medium' : '中杯'} ¥${((medium || 0) / 100).toFixed(0)}`

export const beerDisplayName = (beer, english = false) =>
  english ? englishBeerNames[beer.name] || beer.name : beer.name

export const beerStyleLabel = (beer, english = false) =>
  [
    english ? englishBreweryNames[beer.brewery] || beer.brewery : beer.brewery,
    english ? englishBeerStyles[beer.style] || beer.style || 'Craft beer' : beer.style || '精酿啤酒',
  ]
    .filter(Boolean)
    .join(' · ')

export const toCnyPrice = (value) => {
  const cents = Number(value)
  return Number.isFinite(cents) ? Number((cents / 100).toFixed(2)) : null
}

export const menuSectionName = (beer) => {
  const value = `${beer.category || ''} ${beer.style || ''}`.toLowerCase()
  if (value.includes('ipa')) return 'IPA'
  if (value.includes('wheat') || value.includes('witbier') || value.includes('小麦')) return '小麦啤'
  if (value.includes('fruit') || value.includes('sour') || value.includes('果')) return '果啤'
  if (value.includes('stout') || value.includes('世涛')) return '世涛'
  if (value.includes('porter') || value.includes('波特')) return '波特'
  return beer.category || beer.style || '其他精酿'
}

export const eventLocation = {
  '@type': 'Place',
  name: VENUE.nameZh,
  address: {
    '@type': 'PostalAddress',
    streetAddress: VENUE.streetAddressZh,
    addressLocality: '广州市',
    addressRegion: '广东省',
    postalCode: '510240',
    addressCountry: 'CN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: VENUE.geo.latitude,
    longitude: VENUE.geo.longitude,
  },
}

export const englishEventLocation = {
  '@type': 'Place',
  name: VENUE.nameEn,
  address: {
    '@type': 'PostalAddress',
    streetAddress: VENUE.streetAddressEn,
    addressLocality: 'Guangzhou',
    addressRegion: 'Guangdong',
    postalCode: '510240',
    addressCountry: 'CN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: VENUE.geo.latitude,
    longitude: VENUE.geo.longitude,
  },
}

export const eventOrganizer = {
  '@type': 'Organization',
  name: VENUE.nameZh,
  url: `${VENUE.siteUrl}/`,
}

export const englishEventOrganizer = {
  '@type': 'Organization',
  name: VENUE.nameEn,
  url: `${VENUE.siteUrl}/en/`,
}

const addIfPresent = (target, key, value) => {
  if (value !== undefined && value !== null && value !== '') target[key] = value
}

export const buildEventSchema = (event, english = false) => {
  const schema = {
    '@type': event.schemaType || 'Event',
    name: event.title,
    description: event.description || event.text,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: english ? englishEventLocation : eventLocation,
    organizer: english ? englishEventOrganizer : eventOrganizer,
  }
  if (event.cover) schema.image = `${VENUE.siteUrl}${event.cover}`
  addIfPresent(schema, 'startDate', event.startDate)
  addIfPresent(schema, 'endDate', event.endDate)
  addIfPresent(schema, 'eventStatus', event.eventStatus)
  if (event.price !== undefined && event.price !== null) {
    schema.offers = {
      '@type': 'Offer',
      price: Number(event.price),
      priceCurrency: 'CNY',
      availability: 'https://schema.org/InStock',
    }
    addIfPresent(schema.offers, 'validFrom', event.validFrom)
  }
  return schema
}

export const buildMenuSchema = (beers, english = false) => {
  const sectionMap = {
    '小麦啤': 'Wheat Beer',
    '果啤': 'Fruit Beer',
    '世涛': 'Stout',
    '波特': 'Porter',
    '其他精酿': 'Other Craft Beer',
  }
  const groups = beers.reduce((result, beer) => {
    const rawName = menuSectionName(beer)
    const name = english ? sectionMap[rawName] || rawName : rawName
    const offers = [
      [english ? 'Large' : '大杯', toCnyPrice(beer.priceLarge)],
      [english ? 'Medium' : '中杯', toCnyPrice(beer.priceMedium)],
    ]
      .filter(([, price]) => price !== null)
      .map(([size, price]) => ({
        '@type': 'Offer',
        name: size,
        price,
        priceCurrency: 'CNY',
      }))
    if (!offers.length) return result
    result[name] ||= { '@type': 'MenuSection', name, hasMenuItem: [] }
    result[name].hasMenuItem.push({
      '@type': 'MenuItem',
      name: beerDisplayName(beer, english),
      description: beer.description || beerStyleLabel(beer, english) || (english ? 'Craft beer on tap today' : '九维精酿当日酒款'),
      offers: offers.length === 1 ? offers[0] : offers,
    })
    return result
  }, {})

  const sections = Object.values(groups)
  sections.push({
    '@type': 'MenuSection',
    name: english ? 'Whisky · Full Bottles (700 ml)' : '威士忌 · 整瓶 (700 ml)',
    hasMenuItem: whiskyMenu.map((item) => ({
      '@type': 'MenuItem',
      name: english ? item.nameEn : item.nameZh,
      offers: { '@type': 'Offer', price: item.price, priceCurrency: 'CNY' },
    })),
  })
  sections.push({
    '@type': 'MenuSection',
    name: english ? 'Non-alcoholic Drinks' : '无酒精饮品',
    hasMenuItem: nonAlcoholicMenu.map((item) => ({
      '@type': 'MenuItem',
      name: english ? item.nameEn : item.nameZh,
      offers: { '@type': 'Offer', price: item.price, priceCurrency: 'CNY' },
    })),
  })

  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: english ? 'JUMPWIRE Craft Beer Menu' : '九维精酿酒单',
    description: english
      ? 'Today’s craft beer taps, whisky and alcohol-free drinks at JUMPWIRE in Fenyangli, Haizhu, Guangzhou.'
      : '九维精酿 JUMPWIRE 当日鲜酿酒单，包含 IPA、小麦啤、果啤、整瓶威士忌和无酒精饮品。',
    inLanguage: english ? 'en' : 'zh-CN',
    hasMenuSection: sections,
  }
}

export const buildEventsCollectionSchema = (eventList, english = false) => {
  const datedEvents = eventList.filter((event) => event.startDate).map((event) => buildEventSchema(event, english))
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': english ? `${VENUE.siteUrl}/en/events/#page` : `${VENUE.siteUrl}/events/#page`,
    name: english ? 'Events | JUMPWIRE Guangzhou' : '九维活动｜电影、音乐与人物对谈｜JUMPWIRE',
    description: english
      ? 'Upcoming and past events at JUMPWIRE: film screenings, live music, conversations and community gatherings in Haizhu, Guangzhou.'
      : '九维精酿 JUMPWIRE 的活动记录：电影放映、人物对谈、音乐现场和其他文化活动。',
    url: english ? `${VENUE.siteUrl}/en/events/` : `${VENUE.siteUrl}/events/`,
    inLanguage: english ? 'en' : 'zh-CN',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: [
        ...datedEvents.map((ev, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: ev,
        })),
        {
          '@type': 'ListItem',
          position: datedEvents.length + 1,
          item: {
            '@type': 'EventSeries',
            '@id': english
              ? `${VENUE.siteUrl}/en/events/wo-you-ge-peng-you/#series`
              : `${VENUE.siteUrl}/events/wo-you-ge-peng-you/#series`,
            name: english ? 'A Friend of Mine' : '我有一个朋友',
            url: english
              ? `${VENUE.siteUrl}/en/events/wo-you-ge-peng-you/`
              : `${VENUE.siteUrl}/events/wo-you-ge-peng-you/`,
            organizer: english ? englishEventOrganizer : eventOrganizer,
            location: english ? englishEventLocation : eventLocation,
          },
        },
      ],
    },
  }
}
