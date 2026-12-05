# Managing companies & ventures

All companies and ventures are declared in **`src/data/ventures.ts`**. The
home ecosystem, the `/ventures/` page, each venture page, the footer, the
sitemap and the structured data (JSON-LD) are generated from this list.
No design change is needed to add, remove or update a venture.

## Add a venture

1. Put the official logo (transparent PNG, square, ≥ 256 px) in
   `public/logos/`, then run `npm run optimize:images` to create the WebP.
2. Add an entry:

```ts
{
  id: "toumai-example",
  slug: "toumai-example",          // URL: /ventures/toumai-example/
  name: "Toumai Example",
  logo: "/logos/TExample.webp",    // or null until the logo is supplied
  url: null,                       // official domain once confirmed
  listed: true,
  order: 10,
  sector:  { fr: "…", en: "…", ar: "…" },
  summary: { fr: "…", en: "…", ar: "…" },
},
```

## Rules

| Field | Meaning |
|---|---|
| `url` | Official website. **Leave `null` until the domain is officially confirmed** — the card shows "Official website coming soon". Never guess a domain. |
| `linkActive: false` | Domain confirmed but not online yet: the domain is displayed without a link. Remove the line when the site is live. |
| `listed: false` | Keeps the venture in the registry without showing it anywhere (e.g. TExpress, TMotors, TVentures in this release). |
| `logo: null` | Shows a neutral monogram until the official logo is supplied. |
| `order` | Display order. |

## Current registry (05/12/2026)

| Venture | Website | Logo | Shown |
|---|---|---|---|
| ToumaiPay | pay.toumai.td | ✓ | ✓ |
| ToumaiPost | post.toumai.td | ✓ | ✓ |
| ToumaiHost | host.toumai.td (no DNS yet → not linked) | ✓ | ✓ |
| ToumaiGo | go.toumai.td | monogram (logo to supply) | ✓ |
| Toumai Academy | — | ✓ | ✓ |
| Toumai Tech | — | monogram (logo to supply) | ✓ |
| Toumai Tronix | — | ✓ | ✓ |
| TStore | — | ✓ | ✓ |
| Tami AI | — | ✓ | ✓ |
| TExpress, TMotors, TVentures | — | ✓ | hidden (this release) |
