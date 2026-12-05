# TOUMAI — Deployment & domain migration plan

Status: **preview only**. Nothing in this document has been executed on
production, DNS or the old website. Every step marked 🔒 needs explicit
approval from TOUMAI management.

## 1. Current infrastructure (inspected 05/12/2026, read-only)

| Host | DNS | What answers |
|---|---|---|
| `toumaiholding.com`, `www.` | Cloudflare (NS tony/lucy) | Current website — self-hosted Next.js server behind Cloudflare. **Keep running until launch.** |
| `toumai.td` (apex) | Cloudflare (NS ariella/keenan), proxied | Coolify proxy, **503 "no application"** — nothing deployed |
| `www.toumai.td` | same | Coolify, 503 |
| `post.toumai.td` | same | **ToumaiPost — live service. Do not touch.** |
| `pay.toumai.td` | same | **ToumaiPay landing page — live. Do not touch.** |
| `go.toumai.td` | same | **ToumaiGo placeholder — live. Do not touch.** |
| `host.toumai.td` | none (NXDOMAIN) | — |
| Mail `@toumai.td` | MX → Google Workspace, SPF Google + Cloudflare | **Do not touch MX / SPF / TXT records.** |
| Verifications | TXT: Google site verification, GitHub Pages challenge, Facebook | Keep as is |

Subdomains are separate DNS records (no wildcard), so changing the apex and
`www` records does not affect `post`, `pay`, `go` or email.

## 2. Hosting: Cloudflare Pages

The site is a fully static export (`out/`): no server, no database, no
secrets. Cloudflare Pages is the best fit: the DNS is already on Cloudflare,
it serves `public/_headers` (security headers), gives a preview URL per
branch, and does not load the Coolify server that runs ToumaiPost/Pay/Go.

### Create the project (preview only — safe)

Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git →
`alkhassimking/ToumaiHolding`:

| Setting | Value |
|---|---|
| Production branch | `main` *(leave production unused until launch)* |
| Preview branches | `toumai-td` |
| Framework preset | Next.js (Static HTML Export) |
| Build command | `npm run build` |
| Build output directory | `out` |
| Environment variable | `NODE_VERSION` = `22` |

Each push to `toumai-td` then publishes a preview at
`https://toumai-td.<project>.pages.dev`. **Do not add a custom domain yet.**

> Important: as long as `main` contains the old site, keep the Pages
> production deployment unused (no custom domain) — or set the production
> branch to `toumai-td` only at launch time.

## 3. Launch checklist 🔒

1. Approval of the preview by management.
2. Merge `toumai-td` into `main` (the old version stays archived in Git
   history and in tag `v1-toumaiholding`).
3. Cloudflare Pages → Custom domains → add `toumai.td` and `www.toumai.td`.
   Cloudflare replaces only those two records (currently pointing to the
   Coolify server that returns 503). `post`, `pay`, `go`, MX and TXT are
   untouched.
4. Redirect `www.toumai.td` → `https://toumai.td` (Redirect Rule, 301).
5. Verify: https://toumai.td, /ar/, /en/, /sitemap.xml, /robots.txt.
6. Google Search Console: the `toumai.td` property is already verified
   (TXT). Submit `https://toumai.td/sitemap.xml`.
7. Only after 5–6 succeed: enable the 301 redirects below on the
   **toumaiholding.com** zone.
8. Search Console (old property) → Change of address → toumai.td.

## 4. 301 redirects — toumaiholding.com → toumai.td 🔒

Cloudflare (zone `toumaiholding.com`) → Rules → Redirect Rules, status 301,
preserve query string. Specific rules first, then the catch-all.

| From | To |
|---|---|
| `toumaiholding.com/` and `www.toumaiholding.com/` | `https://toumai.td/` |
| `/privacy` | `https://toumai.td/privacy/` |
| `/terms` | `https://toumai.td/terms/` |
| `/cookies` | `https://toumai.td/cookies/` |
| `/sitemap.xml` | `https://toumai.td/sitemap.xml` |
| everything else `/*` | `https://toumai.td/` |

Anchors (`/#about`, `/#ecosystem`, …) are kept by the browser and exist on
the new home page. The old site had no language URLs (language was chosen in
the browser), so all old URLs go to the French default; visitors switch
language with the selector.

**Email:** `contact@toumaiholding.com` / `Partnership@toumaiholding.com` use
Cloudflare Email Routing on the old zone. Keep that routing active during
the transition even after the web redirects.

## 5. Rollback

Remove the custom domains from the Pages project and restore the previous
apex/`www` records (export them before step 3). Disable the redirect rules
on toumaiholding.com. The old site keeps running throughout.
