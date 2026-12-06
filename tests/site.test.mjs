// Integration tests on the static export (run after `npm run build`).
// Uses only Node's built-in test runner: no extra dependencies.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import path from "node:path";

const OUT = path.resolve("out");
const SITE = "https://toumai.td";
const LOCALES = ["fr", "ar", "en"];
const LEGAL = {
  name: "TOUMAI HOLDING CAPITAL",
  rccm: "TD-NDJ-01-2026-B14-00066",
  nif: "9070154M",
  email: "contact@toumai.td",
  addressPart: "Rue 2ème Voie de Contournement, Diguel, 2ème Carré du 8ème Arrondissement, 270108",
  activity: "Gestion et participations des investissements, prise, acquisition, détention, gestion et administration de participations dans des sociétés et entreprises, notamment.",
};
// Professional translations of the registered corporate purpose (management brief, 06/12/2026).
const ACTIVITY = {
  fr: "Gestion et participations aux investissements, notamment la prise, l’acquisition, la détention, la gestion et l’administration de participations dans des sociétés et entreprises.",
  en: "Investment management and equity participation activities, including the taking, acquisition, holding, management, and administration of interests and shareholdings in companies and enterprises.",
  ar: "إدارة الاستثمارات والمساهمات الاستثمارية، بما يشمل الدخول في الشركات والمؤسسات، والاستحواذ على الحصص والأسهم، وامتلاكها والاحتفاظ بها وإدارتها والإشراف عليها.",
};
const STRATEGY = {
  fr: "Le Groupe développe également une approche stratégique fondée sur l’investissement",
  en: "The Group also pursues a strategic approach focused on investment",
  ar: "كما تتبنى المجموعة نهجاً استراتيجياً يرتكز على الاستثمار",
};

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");

function fileFor(urlPath) {
  const clean = decodeURIComponent(urlPath.split("#")[0].split("?")[0]);
  const p = path.join(OUT, clean);
  if (clean.endsWith("/")) return path.join(p, "index.html");
  if (existsSync(p) && statSync(p).isFile()) return p;
  if (existsSync(path.join(p, "index.html"))) return path.join(p, "index.html");
  return p;
}

const sitemap = readFileSync(path.join(OUT, "sitemap.xml"), "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const pages = urls.map((u) => {
  const p = u.replace(SITE, "");
  return { url: u, path: p, locale: p.split("/")[1], html: readFileSync(fileFor(p), "utf8") };
});

test("sitemap lists every page in the three languages", () => {
  assert.ok(urls.length >= 3 * 27, `only ${urls.length} URLs`);
  for (const l of LOCALES) assert.ok(urls.includes(`${SITE}/${l}/`), `missing ${l} home`);
  for (const u of urls) assert.ok(existsSync(fileFor(u.replace(SITE, ""))), `no file for ${u}`);
});

test("root page offers the three languages and detects the browser language", () => {
  const html = readFileSync(path.join(OUT, "index.html"), "utf8");
  for (const l of LOCALES) assert.match(html, new RegExp(`href="/${l}/"`));
  assert.match(html, /navigator\.languages/);
  assert.match(html, /url=\/fr\//, "no-JS fallback to French");
});

test("each page has correct lang/dir, title, description, canonical and hreflang", () => {
  const titles = new Map();
  for (const p of pages) {
    const htmlTag = p.html.match(/<html[^>]*>/)[0];
    assert.match(htmlTag, new RegExp(`lang="${p.locale}"`), p.path);
    assert.match(htmlTag, new RegExp(`dir="${p.locale === "ar" ? "rtl" : "ltr"}"`), p.path);
    const title = decode(p.html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
    assert.ok(title.length > 5, `title ${p.path}`);
    const key = `${p.locale}|${title}`;
    assert.ok(!titles.has(key), `duplicate title "${title}" on ${p.path} and ${titles.get(key)}`);
    titles.set(key, p.path);
    assert.match(p.html, /<meta name="description" content="[^"]{30,}"/, `description ${p.path}`);
    assert.match(p.html, new RegExp(`<link rel="canonical" href="${p.url}"`), `canonical ${p.path}`);
    for (const l of [...LOCALES, "x-default"]) assert.match(p.html, new RegExp(`hrefLang="${l}"`), `hreflang ${l} on ${p.path}`);
    assert.match(p.html, /property="og:image" content="https:\/\/toumai\.td\/brand\/og-(fr|ar|en)\.jpg"/, `og:image ${p.path}`);
  }
});

test("each page has exactly one h1 and valid JSON-LD", () => {
  for (const p of pages) {
    const h1 = p.html.match(/<h1[\s>]/g) ?? [];
    assert.equal(h1.length, 1, `${p.path} has ${h1.length} h1`);
    const blocks = [...p.html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    assert.ok(blocks.length >= (p.path.split("/").length > 3 ? 2 : 1), `JSON-LD on ${p.path}`);
    for (const b of blocks) JSON.parse(b[1]);
  }
});

test("Organization schema uses the official legal identity", () => {
  const html = pages.find((p) => p.path === "/fr/").html;
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
  const org = graph.find((n) => n["@type"] === "Organization");
  assert.equal(org.name, "TOUMAI");
  assert.equal(org.legalName, LEGAL.name);
  assert.equal(org.taxID, LEGAL.nif);
  assert.equal(org.identifier[0].value, LEGAL.rccm);
  assert.equal(org.email, LEGAL.email);
  assert.equal(org.address.postalCode, "270108");
});

test("internal links and assets resolve to existing files", () => {
  const missing = new Set();
  for (const p of pages) {
    for (const m of p.html.matchAll(/(?:href|src)="(\/[^"#?]*)[^"]*"/g)) {
      const target = decode(m[1]);
      if (target.startsWith("//")) continue;
      if (!existsSync(fileFor(target))) missing.add(`${target} (on ${p.path})`);
    }
  }
  assert.deepEqual([...missing], []);
});

test("external links open in a new tab safely", () => {
  for (const p of pages) {
    for (const m of p.html.matchAll(/<a [^>]*href="https?:\/\/[^"]+"[^>]*>/g)) {
      assert.match(m[0], /target="_blank"/, `${m[0]} on ${p.path}`);
      assert.match(m[0], /rel="noopener noreferrer"/, `${m[0]} on ${p.path}`);
    }
  }
});

test("legal notice shows the exact official identity in every language", () => {
  for (const l of LOCALES) {
    const html = decode(pages.find((p) => p.path === `/${l}/legal/`).html);
    for (const v of [LEGAL.name, LEGAL.rccm, LEGAL.nif, LEGAL.email, LEGAL.addressPart, LEGAL.activity]) {
      assert.ok(html.includes(v), `${l}/legal missing "${v}"`);
    }
  }
});

test("registered purpose and strategic approach appear, kept distinct", () => {
  for (const l of LOCALES) {
    for (const page of ["", "governance/", "investment/"]) {
      const html = decode(pages.find((p) => p.path === `/${l}/${page}`).html);
      assert.ok(html.includes(ACTIVITY[l]), `/${l}/${page} missing registered purpose`);
      assert.ok(html.includes(STRATEGY[l]), `/${l}/${page} missing strategic approach`);
      assert.ok(html.indexOf(ACTIVITY[l]) < html.indexOf(STRATEGY[l]), `/${l}/${page} order`);
    }
  }
});

const visibleText = (html) =>
  decode(html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " "));

test("no em dashes or decorative separators in visible text or titles", () => {
  for (const p of pages) {
    const text = visibleText(p.html);
    assert.ok(!/[—–]/.test(text), `dash on ${p.path}: ${text.match(/.{0,40}[—–].{0,40}/)?.[0]}`);
    assert.ok(!/\s·\s/.test(text), `middle dot separator on ${p.path}`);
    const title = p.html.match(/<title>([^<]*)<\/title>/)[1];
    assert.ok(!/[—–·]/.test(title), `title separator on ${p.path}`);
  }
});

test("section anchors used in links exist on the target page", () => {
  const missing = new Set();
  for (const p of pages) {
    for (const m of p.html.matchAll(/href="(\/[^"#]*)#([^"]+)"/g)) {
      const target = readFileSync(fileFor(m[1]), "utf8");
      if (!target.includes(`id="${m[2]}"`)) missing.add(`${m[1]}#${m[2]} (on ${p.path})`);
    }
  }
  assert.deepEqual([...missing], []);
});

test("one footer per page, companies listed once in it, none in the header", () => {
  for (const p of pages) {
    assert.equal((p.html.match(/<footer/g) || []).length, 1, `footers on ${p.path}`);
    const header = p.html.slice(p.html.indexOf("<header"), p.html.indexOf("</header>"));
    if (!p.path.includes("/group/toumaipay/")) assert.ok(!header.includes("/group/toumaipay/"), `company links in header on ${p.path}`);
    const footer = p.html.slice(p.html.indexOf("<footer"), p.html.indexOf("</footer>"));
    assert.equal((footer.match(/\/group\/toumaipay\//g) || []).length, 1, `footer company list on ${p.path}`);
  }
});

test("no glow, gradient buttons or removed ornaments in the stylesheet", () => {
  const css = readdirSync(path.join(OUT, "_next/static/chunks")).filter((f) => f.endsWith(".css")).map((f) => readFileSync(path.join(OUT, "_next/static/chunks", f), "utf8")).join("");
  for (const banned of ["glow-top", "sahel-band", "gold-text", "eco-pulse", "map-route", "Cormorant"]) {
    assert.ok(!css.includes(banned), `stylesheet still contains ${banned}`);
  }
  assert.ok(!/\.btn-primary\{[^}]*gradient/.test(css), "gradient on primary button");
});

test("footer carries the legal identity on every page", () => {
  for (const p of pages) {
    const html = decode(p.html);
    assert.ok(html.includes(LEGAL.rccm) && html.includes(LEGAL.nif) && html.includes(LEGAL.email), p.path);
  }
});

test("no unverified statistics or links to the previous domain", () => {
  for (const p of pages) {
    const text = p.html.replace(/<script[\s\S]*?<\/script>/g, "");
    assert.ok(!/>\s*(50|20)\+/.test(text), `statistic on ${p.path}`);
    assert.ok(!/href="https?:\/\/(www\.)?toumaiholding\.com/.test(text), `old domain link on ${p.path}`);
  }
});

test("official social links use the X logo and correct destinations", () => {
  const html = pages.find((p) => p.path === "/fr/").html;
  for (const u of ["https://www.linkedin.com/company/toumai-holding/", "https://x.com/toumaiholding", "https://www.instagram.com/toumaiholding/", "https://www.facebook.com/share/1CjbbdRL95/?mibextid=wwXIfr"]) {
    assert.ok(decode(html).includes(`href="${u}"`), `missing ${u}`);
  }
  assert.match(html, /M18\.901 1\.153h3\.68/, "official X glyph");
});

test("brand assets, manifest, robots and security headers are in place", () => {
  for (const f of ["favicon.ico", "favicon.svg", "apple-touch-icon.png", "android-chrome-192x192.png", "android-chrome-512x512.png", "maskable-icon-512.png", "brand/og-fr.jpg", "brand/og-ar.jpg", "brand/og-en.jpg", "brand/toumai-symbol.webp", "404.html"]) {
    assert.ok(existsSync(path.join(OUT, f)), `missing ${f}`);
  }
  const manifest = JSON.parse(readFileSync(path.join(OUT, "manifest.json"), "utf8"));
  assert.equal(manifest.name, "TOUMAI");
  for (const i of manifest.icons) assert.ok(existsSync(path.join(OUT, i.src)), `manifest icon ${i.src}`);
  assert.match(readFileSync(path.join(OUT, "robots.txt"), "utf8"), /Sitemap: https:\/\/toumai\.td\/sitemap\.xml/);
  const headers = readFileSync(path.join(OUT, "_headers"), "utf8");
  for (const h of ["Content-Security-Policy", "Strict-Transport-Security", "X-Content-Type-Options", "Referrer-Policy", "Permissions-Policy"]) {
    assert.ok(headers.includes(h), `missing header ${h}`);
  }
});
