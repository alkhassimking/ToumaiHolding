import type { Metadata } from "next";
import { ArrowUpRight, ArrowLeft, Mail } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import VentureCard from "@/components/ui/VentureCard";
import CompanyLogo from "@/components/ui/CompanyLogo";
import { listedVentures, activeUrl, type Venture } from "@/data/ventures";
import { CONTACT, BRAND } from "@/config/site";
import { type Locale, translations, localePath, localeUrl, fill } from "@/i18n";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, jsonLd } from "@/lib/schema";

export function venturesMetadata(locale: Locale): Metadata {
  const t = translations[locale].ventures;
  return pageMetadata({ locale, path: "/ventures/", title: t.metaTitle, description: t.metaDescription });
}

export function VenturesPage({ locale }: { locale: Locale }) {
  const t = translations[locale];
  const crumbs = breadcrumbJsonLd([
    { name: BRAND.name, url: localeUrl(locale, "/") },
    { name: t.ventures.title, url: localeUrl(locale, "/ventures/") },
  ]);
  return (
    <div className="pt-28 sm:pt-36 pb-20 sm:pb-28 relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(crumbs)} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.08)_0%,transparent_60%)] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader as="h1" label={t.ventures.label} title={t.ventures.title} subtitle={t.ventures.subtitle} />
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {listedVentures.map((v) => (
            <li key={v.id}>
              <VentureCard venture={v} locale={locale} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ventureMetadata(locale: Locale, venture: Venture): Metadata {
  return pageMetadata({
    locale,
    path: `/ventures/${venture.slug}/`,
    title: `${venture.name} — ${venture.sector[locale]}`,
    description: venture.summary[locale],
  });
}

export function VenturePage({ locale, venture }: { locale: Locale; venture: Venture }) {
  const t = translations[locale];
  const url = activeUrl(venture);
  const others = listedVentures.filter((v) => v.id !== venture.id);
  const crumbs = breadcrumbJsonLd([
    { name: BRAND.name, url: localeUrl(locale, "/") },
    { name: t.ventures.title, url: localeUrl(locale, "/ventures/") },
    { name: venture.name, url: localeUrl(locale, `/ventures/${venture.slug}/`) },
  ]);

  return (
    <div className="pt-28 sm:pt-36 pb-20 sm:pb-28 relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(crumbs)} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.08)_0%,transparent_60%)] pointer-events-none" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        <a
          href={localePath(locale, "/ventures/")}
          className="inline-flex items-center gap-2 text-sm text-silver hover:text-gold transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          {t.ventures.back}
        </a>

        <div className="glass-gold rounded-3xl p-7 sm:p-12 glow-gold">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">
            <div className="w-24 h-24 sm:w-32 sm:h-32 shrink-0 flex items-center justify-center">
              <CompanyLogo src={venture.logo} name={venture.name} size={128} />
            </div>
            <div className="min-w-0">
              <p className="text-gold text-xs tracking-[0.25em] uppercase font-semibold mb-3">{venture.sector[locale]}</p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-gradient-gold" style={{ fontFamily: "var(--font-display)" }}>
                {venture.name}
              </h1>
            </div>
          </div>

          <p className="mt-8 text-lg sm:text-xl text-ivory/90 leading-relaxed max-w-3xl">{venture.summary[locale]}</p>

          <dl className="mt-10 grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-gold/10 bg-black/30 p-5">
              <dt className="text-[11px] tracking-[0.2em] uppercase text-silver/70 font-semibold mb-2">{t.ventures.sector}</dt>
              <dd className="text-ivory">{venture.sector[locale]}</dd>
            </div>
            <div className="rounded-2xl border border-gold/10 bg-black/30 p-5">
              <dt className="text-[11px] tracking-[0.2em] uppercase text-silver/70 font-semibold mb-2">{t.ventures.website}</dt>
              <dd className="text-ivory">
                {url ? (
                  <a href={url} target="_blank" rel="noopener" dir="ltr" className="inline-flex items-center gap-1.5 text-gold hover:text-gold-light">
                    {url.replace("https://", "")}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : venture.url ? (
                  <span>
                    <span dir="ltr">{venture.url.replace("https://", "")}</span>
                    <span className="text-silver/70"> — {t.ventures.domainPending}</span>
                  </span>
                ) : (
                  <span className="text-silver/80">{t.ventures.comingSoon}</span>
                )}
              </dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            {url && (
              <a href={url} target="_blank" rel="noopener" className="btn-gold inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold">
                {t.ventures.visit}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(venture.name)}`} className="btn-outline-gold inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium">
              <Mail className="w-4 h-4" aria-hidden="true" />
              {t.ventures.contactCta}
            </a>
          </div>
        </div>

        <section className="mt-12 rounded-2xl border border-gold/10 p-6 sm:p-8" aria-labelledby="part-of">
          <h2 id="part-of" className="text-gold text-xs tracking-[0.25em] uppercase font-semibold mb-3">{t.ventures.partOf}</h2>
          <p className="text-silver leading-relaxed">{fill(t.ventures.partOfBody, { name: venture.name })}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {others.map((o) => (
              <li key={o.id}>
                <a href={localePath(locale, `/ventures/${o.slug}/`)} className="inline-block rounded-full border border-gold/15 px-3.5 py-1.5 text-xs text-silver hover:text-gold hover:border-gold/40 transition-colors">
                  {o.name}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
