import { ArrowUpRight, Mail } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import VentureCard from "@/components/ui/VentureCard";
import CompanyLogo from "@/components/ui/CompanyLogo";
import { CtaBand, crumbsFor, pageCrumbs } from "./shared";
import { CONTACT } from "@/config/site";
import { CLUSTERS, listedVentures, venturesIn, activeUrl, type Venture } from "@/data/ventures";
import { type Locale, getDictionary, pageHref, localePath, fill, PAGE_PATHS } from "@/i18n";
import { jsonLd, ventureJsonLd } from "@/lib/schema";

export function GroupPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const m = d.pages.group;
  const { crumbs, script } = pageCrumbs(locale, "group");
  return (
    <>
      {script}
      <PageHeader
        crumbs={crumbs}
        kicker={m.kicker}
        heading={m.heading}
        lead={m.lead}
        aside={<p className="font-display text-gold-light text-2xl">{fill(d.group.count, { count: listedVentures.length })}</p>}
      />
      <nav aria-label={d.group.directoryTitle} className="sticky top-[4.5rem] z-30 bg-night/90 backdrop-blur-md border-b border-gold/10">
        <ul className="container-x flex gap-2 overflow-x-auto py-3 text-sm">
          {CLUSTERS.map((c) => (
            <li key={c} className="shrink-0">
              <a href={`#${c}`} className="inline-flex items-center h-10 px-4 rounded-full border border-gold/20 text-sand hover:text-gold-light hover:border-gold/50 transition-colors">
                {d.group.clusters[c].title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {CLUSTERS.map((c, i) => (
        <section key={c} id={c} className={`section ${i > 0 ? "border-t border-gold/10" : ""}`} aria-labelledby={`h-${c}`}>
          <div className="container-x grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-10">
            <div className="reveal">
              <h2 id={`h-${c}`} className="display-md text-ivory">{d.group.clusters[c].title}</h2>
              <p className="mt-3 text-sand">{d.group.clusters[c].body}</p>
            </div>
            <ul className="grid sm:grid-cols-2 gap-4">
              {venturesIn(c).map((v) => (
                <li key={v.id} className="reveal">
                  <VentureCard venture={v} locale={locale} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <CtaBand locale={locale} title={d.investment.opportunitiesTitle} body={d.investment.opportunitiesBody} secondary={{ label: d.nav.pages.ecosystem, href: pageHref(locale, "ecosystem") }} />
    </>
  );
}

export function VenturePage({ locale, venture: v }: { locale: Locale; venture: Venture }) {
  const d = getDictionary(locale);
  const p = d.group.profile;
  const url = activeUrl(v);
  const siblings = listedVentures.filter((x) => x.id !== v.id);
  const { crumbs, script } = crumbsFor(locale, [
    { name: d.nav.pages.group, path: PAGE_PATHS.group },
    { name: v.name, path: `/group/${v.slug}/` },
  ]);
  return (
    <>
      {script}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ventureJsonLd(locale, v))} />
      <PageHeader
        crumbs={crumbs}
        kicker={v.sector[locale]}
        heading={v.name}
        lead={v.summary[locale]}
        aside={
          <div className="panel p-6 grid place-items-center w-40 h-40 sm:w-48 sm:h-48">
            <CompanyLogo src={v.logo} name={v.name} size={112} />
          </div>
        }
      />
      <section className="section">
        <div className="container-x grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-12">
          <div className="space-y-12">
            <div className="reveal">
              <h2 className="kicker mb-4">{p.mission}</h2>
              <p className="font-display text-[clamp(1.6rem,1.2rem+1.2vw,2.3rem)] leading-snug text-ivory rtl:font-[var(--font-arabic)]">{v.mission[locale]}</p>
            </div>
            {v.focus[locale].length > 0 && (
              <div className="reveal">
                <h2 className="kicker mb-5">{p.services}</h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {v.focus[locale].map((f) => (
                    <li key={f} className="panel px-5 py-4 text-ivory flex gap-3 items-start">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gold shrink-0" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="reveal panel p-8">
              <h2 className="display-md text-ivory">{p.parentTitle}</h2>
              <p className="mt-3 text-sand leading-relaxed">{fill(p.parentBody, { name: v.name })}</p>
              <a href={pageHref(locale, "investment")} className="link-arrow text-sm mt-5">
                {d.nav.pages.investment} <span aria-hidden="true" className="rtl-flip inline-block">→</span>
              </a>
            </div>
          </div>
          <aside className="reveal lg:sticky lg:top-28 self-start panel p-8">
            <dl className="divide-y divide-gold/10">
              <div className="py-4">
                <dt className="text-sm text-muted">{p.sector}</dt>
                <dd className="text-ivory mt-1">{v.sector[locale]}</dd>
              </div>
              <div className="py-4">
                <dt className="text-sm text-muted">{p.cluster}</dt>
                <dd className="mt-1">
                  <a href={`${pageHref(locale, "group")}#${v.cluster}`} className="text-ivory hover:text-gold-light">{d.group.clusters[v.cluster].title}</a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-sm text-muted">{p.relationship}</dt>
                <dd className="text-ivory mt-1">{d.group.relationship[v.relationship]}</dd>
              </div>
              <div className="py-4">
                <dt className="text-sm text-muted">{p.website}</dt>
                <dd className="mt-1">
                  {url ? (
                    <a href={url} target="_blank" rel="noopener noreferrer" className="text-gold-light hover:text-white inline-flex items-center gap-1.5 ltr">
                      {url.replace("https://", "")}
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      <span className="sr-only">{d.ui.externalLink}</span>
                    </a>
                  ) : v.url ? (
                    <span className="text-sand">
                      <span className="ltr">{v.url.replace("https://", "")}</span> — {d.ui.domainPending}
                    </span>
                  ) : (
                    <span className="text-sand">{d.ui.websiteSoon}</span>
                  )}
                </dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-col gap-3">
              {url && (
                <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  {d.ui.visitSite} <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(v.name)}`} className="btn btn-ghost">
                <Mail className="w-4 h-4" aria-hidden="true" /> {p.contact}
              </a>
            </div>
          </aside>
        </div>
      </section>
      <section className="section border-t border-gold/10" aria-labelledby="siblings">
        <div className="container-x">
          <h2 id="siblings" className="display-md text-ivory mb-8">{p.siblings}</h2>
          <ul className="flex flex-wrap gap-2.5">
            {siblings.map((s) => (
              <li key={s.id}>
                <a href={localePath(locale, `/group/${s.slug}/`)} className="flex items-center gap-2.5 ps-2 pe-4 py-2 rounded-full border border-gold/15 hover:border-gold/50 transition-colors">
                  <CompanyLogo src={s.logo} name={s.name} size={30} />
                  <span className="text-sm text-ivory" dir="ltr">{s.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
