# Deploy

How essentiasalonlounge.com is wired up, and how to put a new version live.

## At a glance

| What | Where | Notes |
| --- | --- | --- |
| Live site | https://essentiasalonlounge.com | Canonical address: no `www`, `https`, pages end in `/` |
| Domain registrar | BigRock | Registration and renewal only. Nameservers point to Cloudflare |
| DNS, SSL, redirects | Cloudflare (zone `essentiasalonlounge.com`) | All DNS records and redirect rules live here, not in BigRock |
| Hosting | Cloudflare Workers, static assets only | Worker name: `summer-frog-3170` |
| Custom domains on the Worker | `essentiasalonlounge.com`, `www.essentiasalonlounge.com` | Plus `summer-frog-3170.<account>.workers.dev` |
| Old domain (retired) | `theessentiasalon.com` | Does not resolve. Must not appear in code, canonicals, schema or sitemap |
| Analytics | Google Analytics 4, `G-BY77SN1QY3` | Default in `config/env.ts`; `NEXT_PUBLIC_GA_ID` overrides |
| Search Console | `google-site-verification` meta tag | Default in `config/env.ts`; `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` overrides. Keep it permanently |

The site is a Next.js static export (`output: "export"`, `trailingSlash: true` in
`next.config.ts`). `bun run build` writes plain HTML/CSS/JS to `out/`; there is no server code.
The Worker only serves those files, so Cloudflare shows no metrics for it and requests are free.

## Put a new version live

1. Make the change and check it locally:

   ```bash
   bun run typecheck && bun run lint
   ```

2. Build the static site:

   ```bash
   bun run build
   ```

   This replaces `out/`. Spot-check `out/robots.txt`, `out/sitemap.xml` and a page's
   `<link rel="canonical">` if SEO code changed.

3. Upload `out/` to the Worker — pick one:

   **Dashboard (current method).** Cloudflare dashboard → Compute → Workers & Pages →
   `summer-frog-3170` → **New deployment** (top right) → upload the **contents** of `out/`
   (the folder holding `index.html`, not a parent folder). It goes live on upload.

   **Wrangler CLI.** From the project root, logged in with `npx wrangler login`:

   ```bash
   npx wrangler deploy --name summer-frog-3170 --assets ./out --compatibility-date 2026-12-01
   ```

4. Check the live site: open https://essentiasalonlounge.com, a service page and
   https://essentiasalonlounge.com/sitemap.xml. Hard-refresh if the old version shows.

To roll back: Worker → **Deployments** → pick the previous deployment → **Rollback**.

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
