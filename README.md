# TOUMAI — corporate platform (toumai.td)

Official website of **TOUMAI**, the group whose parent holding company is
**TOUMAI HOLDING CAPITAL** (Société anonyme, RCCM TD-NDJ-01-2026-B14-00066,
NIF 9070154M, N’Djamena, Chad). It presents the holding, its registered
activity and the companies and ventures of its ecosystem.

> The previous site (Toumai Holding, toumaiholding.com) is preserved on
> `main`, in the full Git history and as the archive branch
> `archive/v1-toumaiholding` (see docs/DEPLOYMENT.md § 6).

## Stack

- Next.js 16 (App Router), **static export** (`out/`) for Cloudflare Pages
- React 19, TypeScript (strict), Tailwind CSS 4. No animation or 3D library;
  the design is deliberately restrained (no glow, gradients or decorative strokes).
- Self-hosted fonts (EB Garamond, Manrope, Noto Sans Arabic, OFL)
- Map of Africa from Natural Earth (public domain), equal-area projection
- Zero-dependency tests (`node:test`) on the built site

## Languages and URLs

| Language | URL |
|---|---|
| Français (default) | `/fr/` |
| العربية (RTL) | `/ar/` |
| English | `/en/` |

`/` is a lightweight language chooser: it sends the visitor to the
language their browser prefers (French when no preference matches, or when
JavaScript is off). Each page then shows a discreet suggestion bar if the
browser language differs, but **never redirects** again; the language
switcher in the header links to the same page in the other languages, and
the choice is remembered for the session.

Every page exists in the three languages with `lang`/`dir`, canonical URL,
`hreflang` alternates (+ `x-default`), Open Graph image per language and
JSON-LD.

| Page | Path (after `/fr`, `/ar`, `/en`) |
|---|---|
| Home | `/` |
| About | `/about/` |
| Corporate Governance (and Corporate Information `#corporate-information`) | `/governance/` |
| Our Companies (directory by sector) | `/group/` |
| Company profile | `/group/<slug>/` |
| Business Sectors | `/industries/` |
| Ecosystem (interactive map) | `/ecosystem/` |
| Innovation & Technology | `/innovation/` |
| Investment & Ventures | `/investment/` |
| Partnerships | `/partnerships/` |
| Toumai Academy | `/academy/` |
| News & Insights | `/news/` |
| Careers | `/careers/` |
| Contact | `/contact/` |
| Legal notice | `/legal/` |
| Privacy, Terms, Cookies | `/privacy/`, `/terms/`, `/cookies/` |

## Where to change things

| What | File |
|---|---|
| Domain, brand, legal identity, registered activity, contact, social links | `src/config/site.ts` (single source of truth) |
| Header menus and footer link columns | `src/config/navigation.ts` |
| Companies & ventures (add / hide / update) | `src/data/ventures.ts`, see [docs/VENTURES.md](docs/VENTURES.md) |
| News articles, job openings | `src/data/news.ts` (empty lists show a clean empty state) |
| Texts (FR / AR / EN) | `src/i18n/dictionaries/*.ts` (typed by `src/i18n/types.ts`) |
| Design tokens and components | `src/app/globals.css`, `src/components/` |
| HTTP security headers, caching | `public/_headers` |
| Favicons, OG images | `npm run brand:assets` (`scripts/generate-brand.py`) |

## Commands

```bash
npm ci
npm run dev              # local development
npm run check            # lint + typecheck + build + tests (what CI runs)
npm run build            # static export to out/
npm test                 # integration tests on out/ (run after build)
npm start                # serve out/ locally
npm run optimize:images  # regenerate WebP logos from the PNG originals
npm run brand:assets     # regenerate favicons and OG images (Python + Pillow)
node scripts/generate-africa-map.mjs  # regenerate the Africa map (see the script header)
```

CI (`.github/workflows/ci.yml`) runs lint, typecheck, build, tests and
`npm audit` on every push.

## Deployment

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). Nothing is deployed to
production, DNS or the old website without explicit approval.
