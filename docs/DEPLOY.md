# Deploy

How essentiasalonlounge.com is wired up, and how to put a new version live.

## At a glance

| What | Where | Notes |
| --- | --- | --- |
| Live site | https://essentiasalonlounge.com | Canonical address: no `www`, `https`, pages end in `/` |
| Domain registrar | BigRock | Registration and renewal only. Nameservers point to Cloudflare |
| DNS, SSL, redirects | Cloudflare (zone `essentiasalonlounge.com`) | All DNS records and redirect rules live here, not in BigRock |
| Hosting | Cloudflare Workers, static assets only | Worker `summer-frog-3170`, config in `wrangler.jsonc` |
| Deploy | `bun run deploy` (Wrangler) | Clean build + upload of `out/` |
| Custom domains on the Worker | `essentiasalonlounge.com`, `www.essentiasalonlounge.com` | Plus `summer-frog-3170.<account>.workers.dev` |
| Old domain (retired) | `theessentiasalon.com` | Does not resolve. Must not appear in code, canonicals, schema or sitemap |
| Analytics | Google Analytics 4, `G-BY77SN1QY3` | Default in `config/env.ts`; `NEXT_PUBLIC_GA_ID` overrides |
| Search Console | `google-site-verification` meta tag | Default in `config/env.ts`; `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` overrides. Keep it permanently |

The site is a Next.js static export (`output: "export"`, `trailingSlash: true` in
`next.config.ts`). `bun run build` writes plain HTML/CSS/JS to `out/`; there is no server code.
The Worker only serves those files, so Cloudflare shows no metrics for it and requests are free.

## Put a new version live

Deploys go through Wrangler (Cloudflare's CLI), configured in `wrangler.jsonc` and installed as a
dev dependency. Do not upload `out/` through the dashboard any more: a dashboard upload skips
`wrangler.jsonc`, so the 404 page and trailing-slash settings can drift.

First time on a machine:

```bash
bun install
```

```bash
bunx wrangler login
```

`wrangler login` opens a browser to sign in to the Cloudflare account that owns
`summer-frog-3170`. `bunx wrangler whoami` shows which account is signed in.

Every release:

1. Check the change:

   ```bash
   bun run typecheck && bun run lint
   ```

2. Build and deploy in one step:

   ```bash
   bun run deploy
   ```

   This deletes `out/` and `.next`, runs a clean `next build`, then `wrangler deploy` uploads
   `out/` to the Worker. It is live when the command prints the deployment ID. Only changed
   files are uploaded.

3. Check the live site: https://essentiasalonlounge.com, a service page, and
   https://essentiasalonlounge.com/sitemap.xml.

To check the config without deploying: `bun run build && bunx wrangler deploy --dry-run`.

To roll back: `bunx wrangler rollback` (pick a version), or dashboard → Worker → Deployments →
previous deployment → Rollback.

### Caching

No cache purge is needed after a deploy. JS/CSS under `/_next/static/` have content-hashed names,
so a new build gets new file names, and the Worker revalidates HTML on each request (ETag).

### What `wrangler.jsonc` sets

| Key | Value | Why |
| --- | --- | --- |
| `name` | `summer-frog-3170` | The existing Worker; changing it creates a new Worker |
| `assets.directory` | `./out` | The static export |
| `assets.html_handling` | `auto-trailing-slash` | `/about` → `/about/`, matching the canonicals |
| `assets.not_found_handling` | `404-page` | Unknown URLs get `out/404.html` with status 404 |
| `routes` | apex + `www` as custom domains | Keeps both attached; `www` is redirected by a Redirect Rule |
| `workers_dev` | `true` | Keeps the `*.workers.dev` preview address |

The config is the source of truth: a setting changed only in the dashboard is overwritten on the
next `bun run deploy`. Change it in `wrangler.jsonc` instead.

## Redirects

Required by SEO: every variant must 301 to `https://essentiasalonlounge.com/...`.

| From | To | Done by |
| --- | --- | --- |
| `http://…` | `https://…` | Cloudflare → SSL/TLS → Edge Certificates → **Always Use HTTPS** on |
| `https://www.essentiasalonlounge.com/*` | `https://essentiasalonlounge.com/*` | Cloudflare → Rules → Redirect Rules (below) |
| `/about` | `/about/` | Workers static assets (`auto-trailing-slash` default) |

www → root redirect rule (Cloudflare → `essentiasalonlounge.com` zone → Rules → Overview →
**Create rule** → Redirect Rule; or use the "Redirect from WWW to root" template):

- When: Hostname equals `www.essentiasalonlounge.com`
- Then: Dynamic redirect, expression
  `concat("https://essentiasalonlounge.com", http.request.uri.path)`, status **301**,
  **Preserve query string** on

Redirect rules run before the Worker, so `www` can stay attached as a custom domain (it keeps
the DNS record and certificate in place).

Check:

```bash
curl -sI https://www.essentiasalonlounge.com/services/hair/ | grep -iE "^(HTTP|location)"
```

```bash
curl -sI http://essentiasalonlounge.com/ | grep -iE "^(HTTP|location)"
```

Both should print `301` and a `location:` on `https://essentiasalonlounge.com/…`.

## BigRock

BigRock only holds the registration. Its nameservers must stay set to the two Cloudflare
nameservers shown in Cloudflare → `essentiasalonlounge.com` → Overview. DNS records, forwarding
or redirects set in BigRock have no effect while Cloudflare is the nameserver. Keep auto-renew on.

## Search Console and Analytics

- Search Console property: `https://essentiasalonlounge.com` (or the domain property).
  Sitemap to submit: `https://essentiasalonlounge.com/sitemap.xml`.
- GA4 key events fired by `components/layout/LeadTracking.tsx`: `whatsapp_click`, `call_click`,
  and `generate_lead` (`form_name: "enquiry"`, the WhatsApp button on the Contact page).
