import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { LEGAL, CONTACT, HOSTING, BRAND } from "@/config/site";
import { type Locale, translations, localePath, localeUrl } from "@/i18n";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, jsonLd } from "@/lib/schema";

export type PolicyKey = "privacy" | "terms" | "cookies";

function Shell({ locale, title, path, children }: { locale: Locale; title: string; path: string; children: React.ReactNode }) {
  const t = translations[locale];
  const crumbs = breadcrumbJsonLd([
    { name: BRAND.name, url: localeUrl(locale, "/") },
    { name: title, url: localeUrl(locale, path) },
  ]);
  return (
    <div className="min-h-screen pt-28 sm:pt-36 pb-16 sm:pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(crumbs)} />
      <article className="max-w-3xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-light mb-6 sm:mb-8 text-gradient-gold" style={{ fontFamily: "var(--font-display)" }}>
          {title}
        </h1>
        <div className="space-y-6 text-silver leading-relaxed text-sm sm:text-base">{children}</div>
        <a href={localePath(locale, "/")} className="inline-flex items-center gap-2 mt-12 text-gold hover:underline">
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          {t.legal.backHome}
        </a>
      </article>
    </div>
  );
}

export function policyMetadata(locale: Locale, page: PolicyKey): Metadata {
  const c = translations[locale].legal[page];
  return pageMetadata({ locale, path: `/${page}/`, title: c.title, description: c.intro });
}

export function PolicyPage({ locale, page }: { locale: Locale; page: PolicyKey }) {
  const t = translations[locale];
  const c = t.legal[page];
  return (
    <Shell locale={locale} title={c.title} path={`/${page}/`}>
      <p className="text-silver/70 text-sm">{t.legal.lastUpdated}</p>
      <p>{c.intro}</p>
      {c.sections.map((s) => (
        <section key={s.title}>
          <h2 className="text-ivory text-xl sm:text-2xl font-light mt-8 mb-3">{s.title}</h2>
          <p>{s.body}</p>
        </section>
      ))}
    </Shell>
  );
}

export function legalNoticeMetadata(locale: Locale): Metadata {
  const n = translations[locale].legal.notice;
  return pageMetadata({ locale, path: "/legal/", title: n.title, description: n.metaDescription });
}

export function LegalNoticePage({ locale }: { locale: Locale }) {
  const t = translations[locale];
  const n = t.legal.notice;
  const rows: [string, React.ReactNode][] = [
    [n.publisher, <strong key="p" className="text-ivory font-semibold">{LEGAL.name}</strong>],
    [n.legalForm, LEGAL.form[locale]],
    [n.capital, <span key="c" dir="ltr">{LEGAL.capital}</span>],
    [n.rccm, <span key="r" dir="ltr">{LEGAL.rccm}</span>],
    [n.nif, <span key="n" dir="ltr">{LEGAL.nif}</span>],
    [n.headOffice, `${LEGAL.address.street}, ${LEGAL.address.locality}, ${LEGAL.address.countryName[locale]}`],
    [n.representative, `${LEGAL.representative.name} — ${LEGAL.representative.title[locale]}`],
    [
      n.contact,
      <span key="ct" className="flex flex-col gap-1">
        <a href={`mailto:${CONTACT.email}`} className="text-gold hover:underline">{CONTACT.email}</a>
        {CONTACT.phones.map((p) => (
          <a key={p.href} href={p.href} dir="ltr" className="hover:text-gold">{p.display}</a>
        ))}
      </span>,
    ],
    [n.hosting, `${HOSTING.name} — ${HOSTING.address}`],
  ];

  return (
    <Shell locale={locale} title={n.title} path="/legal/">
      <p className="text-silver/70 text-sm">{t.legal.lastUpdated}</p>
      <p>{n.intro}</p>
      <dl className="rounded-2xl border border-gold/15 divide-y divide-gold/10 overflow-hidden">
        {rows.map(([k, val]) => (
          <div key={k} className="grid sm:grid-cols-[14rem_1fr] gap-1 sm:gap-6 px-5 py-4 bg-black/30">
            <dt className="text-[11px] tracking-[0.15em] uppercase text-gold/90 font-semibold">{k}</dt>
            <dd className="text-silver">{val}</dd>
          </div>
        ))}
      </dl>
      <section>
        <h2 className="text-ivory text-xl sm:text-2xl font-light mt-8 mb-3">{n.ip}</h2>
        <p>{n.ipBody}</p>
      </section>
      <section>
        <h2 className="text-ivory text-xl sm:text-2xl font-light mt-8 mb-3">{n.history}</h2>
        <p>{n.historyBody}</p>
      </section>
    </Shell>
  );
}
