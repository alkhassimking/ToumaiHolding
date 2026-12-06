# TOUMAI — Deployment & domain migration plan

Status: **preview only**. Nothing in this document has been executed on
production, DNS or the old website. Every step marked 🔒 needs explicit
approval from TOUMAI management.

## 0. Production status (launched 06/12/2026)

| Item | Value |
|---|---|
| Hosting | Cloudflare Pages project **`toumai`** (direct upload), https://toumai.pages.dev |
| Deployed source | branch `toumai-td`, commit `b2d9dae` (`main` untouched) |
| `toumai.td`, `www.toumai.td` | Pages custom domains (apex record changed from the Coolify A record `167.233.86.149` to CNAME `toumai.pages.dev`) |
| `toumai.africa`, `www.toumai.africa` | Redirect rule "toumai.africa vers toumai.td": all requests → 301 `https://toumai.td` + path, query string kept |
| Not changed | `post`, `pay`, `go` subdomains; MX/SPF/TXT of both zones (toumai.td: Google Workspace; toumai.africa: Cloudflare Email Routing) |

**Publishing an update** (direct-upload project): `npm run check`, then zip the
contents of `out/` (without `index.txt` / `__next*` files) and upload it in
Workers & Pages → `toumai` → Create deployment. To deploy automatically on
every push instead, create a Git-connected Pages project (requires authorising
the Cloudflare GitHub app), then move the custom domains to it.

**Rollback**: Workers & Pages → `toumai` → Deployments → previous deployment →
Rollback. To take the site offline entirely, remove the custom domains and
restore the apex A record `167.233.86.149`.

## 1. Infrastructure before launch (inspected 05/12/2026, read-only)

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
2. Create the archive tag `v1-toumaiholding` on `main` (see § 6), then merge
   `toumai-td` into `main`. The old version stays in Git history, the tag
   and the branch `archive/v1-toumaiholding`.
3. Cloudflare Pages → Custom domains → add `toumai.td` and `www.toumai.td`.
   Cloudflare replaces only those two records (currently pointing to the
   Coolify server that returns 503). `post`, `pay`, `go`, MX and TXT are
   untouched.
4. Redirect `www.toumai.td` → `https://toumai.td` (Redirect Rule, 301).
5. Verify: https://toumai.td/ (language chooser → /fr/, /ar/ or /en/),
   /fr/, /ar/, /en/, a company profile, /fr/legal/, /sitemap.xml,
   /robots.txt, and the security headers (`curl -I https://toumai.td/fr/`).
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
| `toumaiholding.com/` and `www.toumaiholding.com/` | `https://toumai.td/` (language chooser) |
| `/privacy` | `https://toumai.td/fr/privacy/` |
| `/terms` | `https://toumai.td/fr/terms/` |
| `/cookies` | `https://toumai.td/fr/cookies/` |
| `/sitemap.xml` | `https://toumai.td/sitemap.xml` |
| everything else `/*` | `https://toumai.td/` |

The old site had no language URLs (language was switched in the browser),
so old pages go to the root, which sends each visitor to the language of
their browser (French by default). Old anchors (`/#about`, `/#ecosystem`)
have dedicated pages now (`/fr/about/`, `/fr/ecosystem/`); the browser
keeps the fragment, which is harmless.

**Email:** `contact@toumaiholding.com` / `Partnership@toumaiholding.com` use
Cloudflare Email Routing on the old zone. Keep that routing active during
the transition even after the web redirects.

## 5. Rollback

Remove the custom domains from the Pages project and restore the previous
apex/`www` records (export them before step 3). Disable the redirect rules
on toumaiholding.com. The old site keeps running throughout.

## 6. Archive of the previous site

The session proxy used to build this release refused tag pushes (HTTP 403),
so the archive is kept in two GitHub-compatible ways:

- branch **`archive/v1-toumaiholding`** at commit `ed5611f` (the last commit
  of the previous site, identical to `main` today);
- `main` itself is untouched until launch.

To create the tag from the GitHub UI: Releases → *Draft a new release* →
*Choose a tag* → type `v1-toumaiholding` → target `main` (or the archive
branch) → *Publish release*. Or locally:

```bash
git tag -a v1-toumaiholding ed5611f -m "Archive: toumaiholding.com site"
git push origin v1-toumaiholding
```

## 7. Notes for the static host

- `/` is a small static page (inline script + `<noscript>` meta refresh)
  that chooses the language: no server-side redirect rule is required.
- `404.html` at the root is the trilingual not-found page; Cloudflare Pages
  serves it automatically.
- `public/_headers` sets HSTS, CSP, `X-Content-Type-Options`,
  `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors 'none'` and
  caching (`/_next/static/*` immutable for a year; `/fonts/*`, `/logos/*`,
  `/brand/*` for 30 days).
  HSTS uses `includeSubDomains` (all current subdomains already answer
  over HTTPS) but **not** `preload`: add it only once that is permanent.
- `next.config.ts` reads `PREVIEW_ASSET_PREFIX` only for private review
  copies hosted under a sub-path. Leave it unset on Cloudflare Pages.
