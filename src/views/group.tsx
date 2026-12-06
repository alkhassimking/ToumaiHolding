import { ArrowUpRight, Mail } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import VentureCard from "@/components/ui/VentureCard";
import CompanyLogo from "@/components/ui/CompanyLogo";
import StatusBadge from "@/components/ui/StatusBadge";
import TextLink from "@/components/ui/TextLink";
import { CtaBand, StandardHeader, crumbsFor, mailto } from "./shared";
import { CLUSTERS, listedVentures, venturesIn, activeUrl, type Venture } from "@/data/ventures";
import { type Locale, getDictionary, pageHref, fill, PAGE_PATHS } from "@/i18n";
import { jsonLd, ventureJsonLd } from "@/lib/schema";

export function GroupPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <>
      <StandardHeader locale={locale} page="group" aside={<p className="text-gold-light text-lg font-semibold">{fill(d.group.count, { count: listedVentures.length })}</p>} />
      <nav aria-label={d.group.directoryTitle} className="sticky top-[4.5rem] z-30 bg-night/95 border-b border-line">
        <ul className="container-x flex gap-1 overflow-x-auto py-2 text-sm">
          {CLUSTERS.map((c) => (
            <li key={c} className="shrink-0">
              <a href={`#${c}`} className="inline-flex items-center h-11 px-3 text-sand hover:text-gold-light transition-colors">
                {d.group.clusters[c].title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {CLUSTERS.map((c, i) => (
        <section key={c} id={c} className={`section ${i % 2 ? "section-alt" : ""}`} aria-labelledby={`h-${c}`}>
          <div className="container-x grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-8 lg:gap-12">
            <div>
              <h2 id={`h-${c}`} className="display-md">
                {d.group.clusters[c].title}
              </h2>
              <p className="mt-2 text-sand">{d.group.clusters[c].body}</p>
            </div>
            <ul className="grid sm:grid-cols-2 gap-4">
              {venturesIn(c).map((v) => (
                <li key={v.id}>
                  <VentureCard venture={v} locale={locale} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <CtaBand
        locale={locale}
        title={d.investment.opportunitiesTitle}
        body={d.investment.opportunitiesBody}
        primary={{ label: d.investment.cta, href: mailto(d.contact.inquiries[1].subject) }}
        secondary={{ label: d.nav.items.ecosystem, href: pageHref(locale, "ecosystem") }}
      />
    </>
  );
}

export function VenturePage({ locale, venture: v }: { locale: Locale; venture: Venture }) {
  const d = getDictionary(locale);
  const p = d.group.profile;
  const url = activeUrl(v);
  const siblings = venturesIn(v.cluster).filter((x) => x.id !== v.id);
  const { crumbs, script } = crumbsFor(locale, [
    { name: d.nav.pages.group, path: PAGE_PATHS.group },
    { name: v.name, path: `/group/${v.slug}/` },
  ]);
  const rows: [string, React.ReactNode][] = [
    [p.sector, v.sector[locale]],
    [
      p.cluster,
      <a key="c" href={`${pageHref(locale, "group")}#${v.cluster}`} className="text-ivory hover:text-gold-light">
        {d.group.clusters[v.cluster].title}
      </a>,
    ],
    [p.relationship, d.group.relationship[v.relationship]],
  ];
  if (v.status) rows.push([p.status, <StatusBadge key="s" status={v.status} label={d.group.status[v.status]} />]);
  rows.push([
    p.website,
    url ? (
      <a key="w" href={url} target="_blank" rel="noopener noreferrer" className="text-gold-light hover:text-white inline-flex items-center gap-1.5 ltr">
        {url.replace("https://", "")}
        <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
        <span className="sr-only">{d.ui.externalLink}</span>
      </a>
    ) : v.url ? (
      <span key="w" className="text-sand">
        <span className="ltr">{v.url.replace("https://", "")}</span>
        <span className="block text-sm text-muted">{d.ui.domainPending}</span>
      </span>
    ) : (
      <span key="w" className="text-sand">{d.ui.websiteSoon}</span>
    ),
  ]);

  return (
    <>
      {script}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ventureJsonLd(locale, v))} />
      <PageHeader
        crumbs={crumbs}
        crumbsLabel={d.ui.breadcrumbLabel}
        eyebrow={v.sector[locale]}
        heading={v.name}
        lead={v.summary[locale]}
        aside={
          <div className="card grid place-items-center w-36 h-36 sm:w-44 sm:h-44">
            <CompanyLogo src={v.logo} name={v.name} size={104} />
          </div>
        }
      />
      <section className="section">
        <div className="container-x grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-12">
          <div className="space-y-12">
            <div>
              <h2 className="eyebrow mb-4">{p.mission}</h2>
              <p className="display-lg">{v.mission[locale]}</p>
            </div>
            {v.focus[locale].length > 0 && (
              <div>
                <h2 className="eyebrow mb-4">{p.services}</h2>
                <ul className="border-t border-line">
                  {v.focus[locale].map((f) => (
                    <li key={f} className="py-3.5 border-b border-line text-ivory">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card p-7">
              <h2 className="display-md">{p.parentTitle}</h2>
              <p className="mt-3 text-sand leading-relaxed">{fill(p.parentBody, { name: v.name })}</p>
              <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
                <TextLink href={pageHref(locale, "investment")} className="text-sm">
                  {d.nav.items.approach}
                </TextLink>
                <TextLink href={pageHref(locale, "governance")} className="text-sm">
                  {d.nav.items.governance}
                </TextLink>
              </div>
            </div>
          </div>
          <aside className="lg:sticky lg:top-28 self-start card p-7">
            <dl className="divide-y divide-line">
              {rows.map(([k, val]) => (
                <div key={k} className="py-3.5 first:pt-0">
                  <dt className="text-sm text-muted">{k}</dt>
                  <dd className="text-ivory mt-1">{val}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-col gap-3">
              {url && (
                <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  {d.ui.visitSite}
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  <span className="sr-only">{d.ui.externalLink}</span>
                </a>
              )}
              <a href={mailto(v.name)} className="btn btn-secondary">
                <Mail className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                {p.contact}
              </a>
            </div>
          </aside>
        </div>
      </section>
      {siblings.length > 0 && (
        <section className="section section-alt" aria-labelledby="siblings">
          <div className="container-x">
            <h2 id="siblings" className="display-md mb-6">
              {d.group.clusters[v.cluster].title}
            </h2>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {siblings.map((s) => (
                <li key={s.id}>
                  <VentureCard venture={s} locale={locale} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CtaBand alt={siblings.length === 0} locale={locale} title={d.nav.pages.group} body={d.pages.group.lead} primary={{ label: d.ui.viewAll, href: pageHref(locale, "group") }} />
    </>
  );
}
