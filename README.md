# TOUMAI — corporate website (toumai.td)

Official website of **TOUMAI**, the brand of the Toumai Holding group
(legal entity: **TOUMAI HOLDING CAPITAL SA**). Central gateway to the
group's companies and ventures.

> The previous site (Toumai Holding, toumaiholding.com) is preserved in the
> Git history and the archival tag `v1-toumaiholding`.

## Stack

- Next.js 16 (App Router) — **static export** (`out/`) for Cloudflare Pages
- React 19, TypeScript (strict), Tailwind CSS 4, Framer Motion
- Self-hosted fonts (Cormorant Garamond, Manrope, Noto Sans Arabic — OFL)

## Languages and URLs

| Language | URL |
|---|---|
| Français (default) | `/` |
| العربية (RTL) | `/ar/` |
| English | `/en/` |

Each page exists in all three languages, rendered as static HTML with
`lang`/`dir`, canonical URL and hreflang alternates. Visitors are never
redirected automatically; the language selector links to the same page in
another language.

Pages: home, `/ventures/`, `/ventures/<slug>/`, `/legal/` (legal notice),
`/privacy/`, `/terms/`, `/cookies/`.

## Where to change things

| What | File |
|---|---|
| Domain, brand, legal identity, contact, social links | `src/config/site.ts` |
| Companies & ventures (add / remove / hide / update) | `src/data/ventures.ts` — see [docs/VENTURES.md](docs/VENTURES.md) |
| Texts (FR / AR / EN) | `src/i18n/locales/*.ts` |
| HTTP security headers | `public/_headers` |

## Commands

```bash
npm ci
npm run dev              # local development
npm run check            # lint + type-check + static build
npm run build            # static export to out/
npm start                # serve out/ locally
npm run optimize:images  # regenerate WebP logos from the PNG originals
```

## Deployment

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). Nothing is deployed to
production, DNS or the old website without explicit approval.
