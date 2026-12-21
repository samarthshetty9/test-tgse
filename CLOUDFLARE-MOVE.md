# Moving tgse.org.in off Netlify to Cloudflare Pages

Why: the Netlify account is over its plan limit. Every path on tgse.org.in now returns
`{"error":"usage_exceeded"}`, and it stopped publishing two days before that.

This branch is the site made ready for Cloudflare Pages. Nothing here is live, and no DNS
has been touched.

## What changed in this branch

- `next.config.mjs`: `output: 'export'`, `images.unoptimized: true`, `trailingSlash: true`.
  The site is entirely static (every route is prerendered), so it exports to plain files in
  `out/` and needs no Node server.
- `src/app/robots.js` and `src/app/sitemap.js`: `export const dynamic = 'force-static'`, which
  Next requires for those two route handlers when exporting.
- `public/tracker.js`: the page-view ping now goes to `/api/track` instead of
  `/.netlify/functions/track`.
- `functions/api/track.js` and `functions/api/stats.js`: the same counter and the same private
  stats page, ported from Netlify Functions + Blobs to Cloudflare Pages Functions + KV.
  Same behaviour, same key, same HTML, same privacy note, 120-day retention.
- `wrangler.toml`: Pages project config with the KV binding `TGSE_STATS`.

Not carried over, on purpose: `netlify/functions/enquiry.js`. Since the site's own lead form
was removed, every enquiry goes through the school's Google Form, so nothing calls it.

## What the move needs from him

1. A Cloudflare account (free plan is enough for this site), or access to one.
2. The GoDaddy login for tgse.org.in. The domain's DNS currently runs on Netlify's
   nameservers (dns1-4.p02.nsone.net), inside the same Netlify account that is over its
   limit, so the records cannot be edited without that account. Moving the domain to
   Cloudflare means changing the nameservers at GoDaddy, and only the GoDaddy login can do
   that.

Without one of those two, the site can still be built and served on a `*.pages.dev` address,
but tgse.org.in itself cannot be pointed at it.

## Steps, once he says yes

1. Cloudflare dashboard, Workers & Pages, Create, Pages, Connect to Git, pick
   `samarthshetty9/test-tgse` and this branch.
2. Build command `npx next build`, output directory `out`, framework preset Next.js (static).
3. Storage & Databases, KV, create a namespace named `tgse-stats`, then bind it to the Pages
   project as `TGSE_STATS` (or paste its id into `wrangler.toml`).
4. Deploy. The site comes up on `<project>.pages.dev`. Check the home page, a blog-free page
   set, the popup, the Google Form button on /vacation-classes and /contact, `/robots.txt`,
   `/sitemap.xml`, one page-view ping, and `/.netlify`-free `/api/stats?key=...`.
5. Custom domains: add `tgse.org.in` and `www.tgse.org.in` to the Pages project, then change
   the nameservers at GoDaddy to the two Cloudflare gives. Cloudflare will import the existing
   records; keep the Google Workspace mail records if any exist.
6. After it resolves, confirm the same checks on the real domain, then merge this branch to
   main so future edits deploy from main.

## What is different on Cloudflare

- Images are served as uploaded rather than optimised by Next, so a few are larger. If that
  matters, add a Cloudflare Image Resizing rule later.
- Visitor counts start from zero. The old Netlify Blobs history stays in the Netlify account
  and is not migrated.
- Deploys come from the Cloudflare project, not Netlify; the old site can be left as it is or
  deleted later.

## Rollback

Point the nameservers back at Netlify (or restore the records), and the old site serves again.
