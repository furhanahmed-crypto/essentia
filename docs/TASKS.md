# Tasks

## Phase 1 — Foundation

- [x] Process logos (sage removal + crop)
- [x] Place salon photos under `public/images/`
- [x] Scaffold Next/Bun from Eat Rrite marketing half
- [x] `brand.json`, docs, CSS tokens, theme toggle
- [x] Layout shell + routes

## Phase 2 — Homepage

- [x] Hero, about, marquee, service grid, why, process, FAQ, testimonials, CTA
- [ ] Optional: pull additional stills/reels from Instagram when needed

## Phase 3 — Remaining pages

- [x] About, Services index, `/services/[slug]`, Packages, Contact
- [x] SEO sitemap/robots/manifest
- [x] Lint, typecheck and production build green

## Phase 4 — Launch SEO and deploy

- [x] Move every URL to `https://essentiasalonlounge.com` (canonicals, OG/Twitter, schema, robots, sitemap)
- [x] Sitemap with trailing-slash URLs and `lastmod`
- [x] GA4 `G-BY77SN1QY3` + key events (`whatsapp_click`, `call_click`, `generate_lead`)
- [x] Search Console verification meta tag
- [x] Hide the dead `support@theessentiasalon.com` until the client confirms an email
- [x] Wrangler deploy (`wrangler.jsonc`, `bun run deploy`) and `docs/DEPLOY.md`
- [ ] Cloudflare: Redirect Rule www → apex (301) and Always Use HTTPS
- [ ] Confirm the client's working email, set it in `brand.json`
- [ ] Search Console: verify, submit `sitemap.xml`
