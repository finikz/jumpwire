(() => {
  const routes = {"/about":"/en/about/","/about/index.html":"/en/about/","/events/wo-you-ge-peng-you/aze-tattoo":"/en/events/wo-you-ge-peng-you/aze-tattoo/","/events/wo-you-ge-peng-you/aze-tattoo/index.html":"/en/events/wo-you-ge-peng-you/aze-tattoo/","/events/wo-you-ge-peng-you/esther":"/en/events/wo-you-ge-peng-you/esther/","/events/wo-you-ge-peng-you/esther/index.html":"/en/events/wo-you-ge-peng-you/esther/","/events/wo-you-ge-peng-you/guo-daxiong":"/en/events/wo-you-ge-peng-you/guo-daxiong/","/events/wo-you-ge-peng-you/guo-daxiong/index.html":"/en/events/wo-you-ge-peng-you/guo-daxiong/","/events/wo-you-ge-peng-you":"/en/events/wo-you-ge-peng-you/","/events/wo-you-ge-peng-you/index.html":"/en/events/wo-you-ge-peng-you/","/events/wo-you-ge-peng-you/kelly":"/en/events/wo-you-ge-peng-you/kelly/","/events/wo-you-ge-peng-you/kelly/index.html":"/en/events/wo-you-ge-peng-you/kelly/","/events/wo-you-ge-peng-you/olivia-mo":"/en/events/wo-you-ge-peng-you/olivia-mo/","/events/wo-you-ge-peng-you/olivia-mo/index.html":"/en/events/wo-you-ge-peng-you/olivia-mo/","/events/wo-you-ge-peng-you/vika":"/en/events/wo-you-ge-peng-you/vika/","/events/wo-you-ge-peng-you/vika/index.html":"/en/events/wo-you-ge-peng-you/vika/","/notes/barrel-aged-beer":"/en/notes/barrel-aged-beer/","/notes/barrel-aged-beer/index.html":"/en/notes/barrel-aged-beer/","/notes/beer-bbq-pairing":"/en/notes/beer-bbq-pairing/","/notes/beer-bbq-pairing/index.html":"/en/notes/beer-bbq-pairing/","/notes/beer-color":"/en/notes/beer-color/","/notes/beer-color/index.html":"/en/notes/beer-color/","/notes/beer-dessert-pairing":"/en/notes/beer-dessert-pairing/","/notes/beer-dessert-pairing/index.html":"/en/notes/beer-dessert-pairing/","/notes/beer-entry-friendly":"/en/notes/beer-entry-friendly/","/notes/beer-entry-friendly/index.html":"/en/notes/beer-entry-friendly/","/notes/beer-glassware":"/en/notes/beer-glassware/","/notes/beer-glassware/index.html":"/en/notes/beer-glassware/","/notes/beer-history-reading":"/en/notes/beer-history-reading/","/notes/beer-history-reading/index.html":"/en/notes/beer-history-reading/","/notes/beer-hotpot-pairing":"/en/notes/beer-hotpot-pairing/","/notes/beer-hotpot-pairing/index.html":"/en/notes/beer-hotpot-pairing/","/notes/beer-ingredients":"/en/notes/beer-ingredients/","/notes/beer-ingredients/index.html":"/en/notes/beer-ingredients/","/notes/beer-menu-terms":"/en/notes/beer-menu-terms/","/notes/beer-menu-terms/index.html":"/en/notes/beer-menu-terms/","/notes/beer-off-flavors":"/en/notes/beer-off-flavors/","/notes/beer-off-flavors/index.html":"/en/notes/beer-off-flavors/","/notes/beer-water-terroir":"/en/notes/beer-water-terroir/","/notes/beer-water-terroir/index.html":"/en/notes/beer-water-terroir/","/notes/beer-yeast":"/en/notes/beer-yeast/","/notes/beer-yeast/index.html":"/en/notes/beer-yeast/","/notes/craft-beer-social":"/en/notes/craft-beer-social/","/notes/craft-beer-social/index.html":"/en/notes/craft-beer-social/","/notes/craft-vs-industrial":"/en/notes/craft-vs-industrial/","/notes/craft-vs-industrial/index.html":"/en/notes/craft-vs-industrial/","/notes/dark-beer-strength":"/en/notes/dark-beer-strength/","/notes/dark-beer-strength/index.html":"/en/notes/dark-beer-strength/","/notes/first-craft-beer-order":"/en/notes/first-craft-beer-order/","/notes/first-craft-beer-order/index.html":"/en/notes/first-craft-beer-order/","/notes/imperial-stout":"/en/notes/imperial-stout/","/notes/imperial-stout/index.html":"/en/notes/imperial-stout/","/notes":"/en/notes/","/notes/index.html":"/en/notes/","/notes/ipa-love-hate":"/en/notes/ipa-love-hate/","/notes/ipa-love-hate/index.html":"/en/notes/ipa-love-hate/","/notes/ipa-wheat-fruit-guide":"/en/notes/ipa-wheat-fruit-guide/","/notes/ipa-wheat-fruit-guide/index.html":"/en/notes/ipa-wheat-fruit-guide/","/notes/low-abv-beer":"/en/notes/low-abv-beer/","/notes/low-abv-beer/index.html":"/en/notes/low-abv-beer/","/notes/pilsner-craft":"/en/notes/pilsner-craft/","/notes/pilsner-craft/index.html":"/en/notes/pilsner-craft/","/notes/saison-guide":"/en/notes/saison-guide/","/notes/saison-guide/index.html":"/en/notes/saison-guide/","/notes/sour-beer-not-spoiled":"/en/notes/sour-beer-not-spoiled/","/notes/sour-beer-not-spoiled/index.html":"/en/notes/sour-beer-not-spoiled/","/notes/what-is-craft-beer":"/en/notes/what-is-craft-beer/","/notes/what-is-craft-beer/index.html":"/en/notes/what-is-craft-beer/","/notes/wild-fermentation-beer":"/en/notes/wild-fermentation-beer/","/notes/wild-fermentation-beer/index.html":"/en/notes/wild-fermentation-beer/","/events":"/en/events/","/events/index.html":"/en/events/","/":"/en/","/menu":"/en/menu/","/menu/index.html":"/en/menu/","/event":"/en/events/","/event/index.html":"/en/events/","/faq":"/en/about/#faq","/faq/index.html":"/en/about/#faq","/visit":"/en/about/#visit","/visit/index.html":"/en/about/#visit","/notes/standalone/barrel-aged-beer.html":"/en/notes/barrel-aged-beer/","/notes/standalone/beer-bbq-pairing.html":"/en/notes/beer-bbq-pairing/","/notes/standalone/beer-color.html":"/en/notes/beer-color/","/notes/standalone/beer-dessert-pairing.html":"/en/notes/beer-dessert-pairing/","/notes/standalone/beer-entry-friendly.html":"/en/notes/beer-entry-friendly/","/notes/standalone/beer-glassware.html":"/en/notes/beer-glassware/","/notes/standalone/beer-history-reading.html":"/en/notes/beer-history-reading/","/notes/standalone/beer-hotpot-pairing.html":"/en/notes/beer-hotpot-pairing/","/notes/standalone/beer-ingredients.html":"/en/notes/beer-ingredients/","/notes/standalone/beer-menu-terms.html":"/en/notes/beer-menu-terms/","/notes/standalone/beer-off-flavors.html":"/en/notes/beer-off-flavors/","/notes/standalone/beer-water-terroir.html":"/en/notes/beer-water-terroir/","/notes/standalone/beer-yeast.html":"/en/notes/beer-yeast/","/notes/standalone/craft-beer-social.html":"/en/notes/craft-beer-social/","/notes/standalone/craft-vs-industrial.html":"/en/notes/craft-vs-industrial/","/notes/standalone/dark-beer-strength.html":"/en/notes/dark-beer-strength/","/notes/standalone/first-craft-beer-order.html":"/en/notes/first-craft-beer-order/","/notes/standalone/imperial-stout.html":"/en/notes/imperial-stout/","/notes/standalone/ipa-love-hate.html":"/en/notes/ipa-love-hate/","/notes/standalone/ipa-wheat-fruit-guide.html":"/en/notes/ipa-wheat-fruit-guide/","/notes/standalone/low-abv-beer.html":"/en/notes/low-abv-beer/","/notes/standalone/pilsner-craft.html":"/en/notes/pilsner-craft/","/notes/standalone/saison-guide.html":"/en/notes/saison-guide/","/notes/standalone/sour-beer-not-spoiled.html":"/en/notes/sour-beer-not-spoiled/","/notes/standalone/what-is-craft-beer.html":"/en/notes/what-is-craft-beer/","/notes/standalone/wild-fermentation-beer.html":"/en/notes/wild-fermentation-beer/"};
  const preferenceKey = 'jumpwire-language';
  const remember = (language) => { try { localStorage.setItem(preferenceKey, language); } catch {} };
  document.addEventListener('click', (event) => {
    const anchor = event.target.closest?.('a') || event.target.parentElement?.closest('a');
    const label = (anchor?.textContent || anchor?.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (/^(en|english)$/.test(label)) remember('en');
    if (/^(中文|简体中文|chinese)$/.test(label)) remember('zh');
  });

  let path = location.pathname;
  try { path = decodeURIComponent(path); } catch {}
  path = path.replace(/\/+$/, '') || '/';
  if (path !== '/en' && !path.startsWith('/en/')) {
    let language;
    try { language = localStorage.getItem(preferenceKey); } catch {}
    if (language !== 'zh' && language !== 'en') {
      const locale = (navigator.languages && navigator.languages[0]) || navigator.language || '';
      language = /^zh(?:[-_]|$)/i.test(locale) ? 'zh' : 'en';
    }

    if (language === 'en') {
      const cleanPath = path.replace(/\/index\.html$/, '');
      const noteCopy = cleanPath.match(/^\/notes\/(.+?)\s+\d+$/);
      const destination = routes[path] || routes[cleanPath] || (noteCopy && routes['/notes/' + noteCopy[1]]);
      if (destination) {
        const [targetPath, targetHash] = destination.split('#', 2);
        location.replace(targetPath + location.search + (targetHash ? '#' + targetHash : location.hash));
        return;
      }
    }
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());

  const analytics = document.createElement('script');
  analytics.async = true;
  analytics.id = 'jumpwire-gtm';
  analytics.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-5KM7DR2X';
  document.head.appendChild(analytics);
})();
