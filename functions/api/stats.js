// Private visitor stats page for tgse.org.in, on Cloudflare Pages Functions + KV.
// Cloudflare port of netlify/functions/stats.mjs. Reachable only with the key.

const STATS_KEY = 'tgse-5c9b594aa90a728a7fc263e0';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

export async function onRequestGet(context) {
  const { request, env } = context;
  const key = new URL(request.url).searchParams.get('key');
  if (key !== STATS_KEY) {
    return new Response('Not found', { status: 404 });
  }
  try {
    const totals = (await env.TGSE_STATS.get('totals', { type: 'json' })) || { views: 0, since: '-' };

    const list = await env.TGSE_STATS.list({ prefix: 'day-' });
    const days = [];
    for (const k of list.keys) {
      const d = await env.TGSE_STATS.get(k.name, { type: 'json' });
      if (d) {
        days.push({
          date: k.name.slice(4),
          views: d.views || 0,
          visitors: Object.keys(d.visitors || {}).length,
        });
      }
    }
    days.sort((a, b) => (a.date < b.date ? 1 : -1));

    // Drop days older than 120 days.
    const cutoff = new Date(Date.now() + 5.5 * 60 * 60 * 1000 - 120 * 24 * 60 * 60 * 1000)
      .toISOString().slice(0, 10);
    for (const k of list.keys) {
      if (k.name.slice(4) < cutoff) await env.TGSE_STATS.delete(k.name);
    }

    const sum = (arr, f) => arr.reduce((s, x) => s + f(x), 0);
    const last7 = days.slice(0, 7);
    const last30 = days.slice(0, 30);
    const last90 = days.slice(0, 92);

    const section = (label, arr) =>
      '<tr><td>' + label + '</td><td>' + sum(arr, (d) => d.views) + '</td><td>' +
      sum(arr, (d) => d.visitors) + '</td></tr>';

    const rows = days.slice(0, 92)
      .map((d) => '<tr><td>' + esc(d.date) + '</td><td>' + d.views + '</td><td>' + d.visitors + '</td></tr>')
      .join('');

    const html = `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>The Global School of Excellence - Website visitors</title>
<style>
body{font-family:Arial,sans-serif;max-width:640px;margin:24px auto;padding:0 16px;color:#111}
h1{font-size:20px} h2{font-size:16px;margin-top:28px}
table{border-collapse:collapse;width:100%} td,th{border:1px solid #ddd;padding:6px 10px;text-align:left;font-size:14px}
th{background:#f5f5f5} .note{color:#666;font-size:13px;margin-top:16px;line-height:1.5}
</style></head><body>
<h1>The Global School of Excellence - Website visitors</h1>
<p>Counting since <b>${esc(totals.since)}</b>. Total page loads so far: <b>${totals.views}</b></p>
<h2>Summary</h2>
<table><tr><th>Period</th><th>Page loads</th><th>Estimated visitors (sum of daily estimates)</th></tr>
${section('Last 7 days', last7)}
${section('Last 30 days', last30)}
${section('Last 3 months', last90)}
</table>
<h2>Day by day</h2>
<table><tr><th>Date</th><th>Page loads</th><th>Estimated visitors that day</th></tr>
${rows}
</table>
<p class="note">Page loads = every time any page on the site is opened. Visitors are estimated per day: a browser is counted once per day, so a person who visits on three different days counts three times in a multi-day total. No personal data, IP addresses or cookies are stored.</p>
</body></html>`;

    return new Response(html, {
      headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
    });
  } catch (e) {
    return new Response('Stats unavailable right now', { status: 500 });
  }
}
