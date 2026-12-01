const UPSTREAM_HTML_URL =
  'https://raw.githubusercontent.com/riqualrity-cyber/quiet-match-gallery/main/index.html';

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === '/favicon.ico') {
      return new Response(null, { status: 204 });
    }

    if (url.pathname !== '/' && url.pathname !== '/index.html') {
      return Response.redirect(`${url.origin}/`, 302);
    }

    const upstream = await fetch(UPSTREAM_HTML_URL, {
      headers: { 'User-Agent': 'quiet-match-gallery-worker/1.0' },
      cf: { cacheTtl: 60, cacheEverything: true }
    });

    if (!upstream.ok) {
      return new Response('Service temporarily unavailable', {
        status: 502,
        headers: { 'content-type': 'text/plain; charset=utf-8' }
      });
    }

    // Explicitly construct clean headers: raw.githubusercontent.com sends
    // text/plain and restrictive CSP headers that must NOT be forwarded.
    return new Response(upstream.body, {
      status: 200,
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'public, max-age=60',
        'x-content-type-options': 'nosniff'
      }
    });
  }
};
