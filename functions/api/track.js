// Visitor counter for tgse.org.in, on Cloudflare Pages Functions + KV.
// Privacy-light: no cookies, no IP addresses stored. A visitor is counted as
// unique per day via a one-way hash of IP + browser + date, which cannot be
// reversed and rotates every day. This is the Cloudflare port of
// netlify/functions/track.mjs.

const istDay = () => {
  const ist = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
  return ist.toISOString().slice(0, 10);
};

const sha256hex = async (text) => {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
};

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'POST' && request.method !== 'GET') {
    return new Response('method not allowed', { status: 405 });
  }
  try {
    const day = istDay();
    const ip = request.headers.get('CF-Connecting-IP') || '';
    const ua = request.headers.get('user-agent') || '';
    const visitorHash = (await sha256hex(ip + '|' + ua + '|' + day)).slice(0, 24);

    const totals = (await env.TGSE_STATS.get('totals', { type: 'json' })) || { views: 0, since: day };
    totals.views += 1;
    await env.TGSE_STATS.put('totals', JSON.stringify(totals));

    const key = 'day-' + day;
    const d = (await env.TGSE_STATS.get(key, { type: 'json' })) || { views: 0, visitors: {} };
    d.views += 1;
    d.visitors[visitorHash] = 1;
    await env.TGSE_STATS.put(key, JSON.stringify(d));

    return new Response(null, { status: 204 });
  } catch (e) {
    // Never break the site because of counting.
    return new Response('ok', { status: 200 });
  }
}
