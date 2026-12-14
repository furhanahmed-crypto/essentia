# Essentia — The Salon Lounge

Static marketing site for Essentia Salon Lounge, a premium unisex salon in Attapur, Hyderabad.

## Stack

Next.js 16 · React 19 · Bun · Tailwind CSS 4 · shadcn · Framer Motion

## Setup

```bash
bun install
bun run dev
```

```bash
bun run lint
bun run typecheck
bun run build
```

## Deploy

Hosted on Cloudflare Workers (static assets), domain at BigRock, DNS on Cloudflare.

```bash
bunx wrangler login   # once per machine
bun run deploy        # clean build + upload out/
```

Full setup, redirects and rollback: [`docs/DEPLOY.md`](docs/DEPLOY.md).

## Brand

All brand fields live in [`brand.json`](brand.json). Import via `@/constants/brand`.

## Content

- Services: `constants/services/services.json` (no prices)
- Packages: `constants/packages/packages.json` (no prices)
- Menu source: Essentia menu PDF (15-09-2025)

## Logos

```bash
python3 scripts/process-logo.py
```

Source files: `assets/brand/logo.png`, `assets/brand/logo-square.png`.

<!-- pair-extraordinaire 2026-12-14T09:03:20Z -->
