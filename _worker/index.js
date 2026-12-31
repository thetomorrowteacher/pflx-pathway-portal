// Cloudflare Worker for PFLX Core Pathways. Runs only when no static file matches the path.
// "/" loads login.html (as in vercel.json). /api/* is passed to the existing Vercel functions
// until they move to Cloudflare too, so AI, Discord, Slack and course uploads keep working.
const API_ORIGIN = 'https://pflx-pathway-portal.vercel.app';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      return fetch(new Request(API_ORIGIN + url.pathname + url.search, request));
    }
    if (url.pathname === '/') {
      const res = await env.ASSETS.fetch(new Request(new URL('/login.html', url), request));
      const out = new Response(res.body, res);
      out.headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
      return out;
    }
    return env.ASSETS.fetch(request);
  }
};
