# Managing companies & ventures

All companies and ventures are declared in **`src/data/ventures.ts`**. Everything
below is generated from that list:

- the home page group grid and ecosystem map
- the Our Group directory (`/<lang>/group/`) and each profile page (`/<lang>/group/<slug>/`)
- Industries, the Ecosystem page, the "Our Group" mega menu and the footer
- the sitemap and the structured data (JSON-LD)

Adding, hiding or updating a venture needs no design or page change.

## Fields

| Field | Meaning |
|---|---|
| `id`, `slug` | Stable identifier; `slug` is the URL (`/fr/group/<slug>/`). Never change a published slug. |
| `name` | Brand name exactly as the company writes it (e.g. `ToumaiPay`, `Toumai Tronix`). |
| `logo` | Transparent logo under `/public/logos/` (WebP), or `null` → neutral monogram until the official logo is supplied. |
| `url` | Official website. **`null` until the domain is officially confirmed**: the profile shows "Website coming soon". Never guess a domain. |
| `linkActive: false` | Domain confirmed but not online yet: the domain is shown without a link. Remove the line when the site is live. |
| `status` | `operating` or `development`, shown as a badge. **Only when verified** (live site or management confirmation); omit when unknown. |
| `listed` | `false` keeps the entry in the registry without showing it anywhere. |
| `order` | Display order across the site. |
| `cluster` | Division shown on the map and in Industries: `finance`, `infrastructure`, `mobility`, `technology`, `commerce`, `education`. Cluster names and descriptions are in the dictionaries (`group.clusters`). |
| `relationship` | Link with TOUMAI HOLDING CAPITAL: `ecosystem` (default), `subsidiary`, `participation`, `brand`, `project`. **Keep `ecosystem` until the legal relationship is formally confirmed.** Only `subsidiary` adds the company as `subOrganization` in the holding's JSON-LD. |
| `sector` | Industry, in FR / EN / AR. |
| `summary` | One sentence for cards and meta descriptions, FR / EN / AR. |
| `mission` | One sentence for the profile page, FR / EN / AR. |
| `focus` | Services or focus areas (list per language). Only facts confirmed by the company or its official site; add a `// Source:` comment. |

## Add a venture

1. Put the official logo (transparent PNG, square, ≥ 256 px) in
   `public/logos/`, then run `npm run optimize:images` to create the WebP.
2. Add an entry to `ventures` (copy an existing one), fill the three
   languages, choose `cluster`, keep `relationship: "ecosystem"` unless
   confirmed.
3. `npm run check`: the tests verify that every profile page is generated
   in the three languages, linked, in the sitemap and with valid JSON-LD.

## Rules

- Never invent activities, partnerships, figures, addresses or domains.
- Toumai Tech and Toumai Tronix are two distinct companies: never merge them.
- Each company appears once on the home page (by sector) and once in the footer; the header menus link to the directory rather than listing companies.
- Removing an entry removes its pages: prefer `listed: false`.

## Current registry (06/12/2026)

Statuses were checked on the live sites on 06/12/2026. go.toumai.td now serves a working web app, but its launch status is not confirmed, so ToumaiGo shows no status.

| Venture | Division | Website | Logo | Status | Shown |
|---|---|---|---|---|---|
| ToumaiPay | Finance | pay.toumai.td | ✓ | In development | ✓ |
| ToumaiPost | Infrastructure | post.toumai.td | ✓ | Operating | ✓ |
| ToumaiHost | Infrastructure | host.toumai.td (no DNS yet → not linked) | ✓ | not shown | ✓ |
| ToumaiGo | Mobility | go.toumai.td | monogram (logo to supply) | not shown | ✓ |
| Toumai Express | Mobility | — | ✓ | not shown | ✓ |
| TMotors | Mobility | — | ✓ | not shown | ✓ |
| Toumai Tech | Technology | — | monogram (logo to supply) | not shown | ✓ |
| Toumai Tronix | Technology | — | ✓ | not shown | ✓ |
| Tami AI | Technology | — | ✓ | not shown | ✓ |
| TStore | Commerce | — | ✓ | not shown | ✓ |
| Toumai Academy | Education | — | ✓ | not shown | ✓ |
| TVentures | Finance | — | ✓ | not shown | hidden (status to confirm) |

All relationships are `ecosystem` pending legal confirmation.
