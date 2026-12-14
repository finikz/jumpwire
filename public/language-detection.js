(() => {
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
})();
