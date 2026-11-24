const PUBLIC_ORIGIN = 'https://jumpwire.cn'
const JBM_UPSTREAM = 'https://www.jumpwire.cn'

addEventListener('fetch', (event) => {
  event.respondWith(handleRequest(event.request))
})

async function handleRequest(request) {
  const incomingUrl = new URL(request.url)

  if (incomingUrl.pathname === '/jbm') {
    return Response.redirect(`${PUBLIC_ORIGIN}/jbm/${incomingUrl.search}`, 308)
  }

  if (!incomingUrl.pathname.startsWith('/jbm/')) {
    return new Response('Not Found', { status: 404 })
  }

  const upstreamUrl = new URL(`${incomingUrl.pathname}${incomingUrl.search}`, JBM_UPSTREAM)
  return fetch(new Request(upstreamUrl.toString(), request))
}
