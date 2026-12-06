import SectionHeading from "@/components/ui/SectionHeading";
import EcosystemMap from "@/components/ui/EcosystemMap";
import ActivitySection from "@/components/ui/ActivitySection";
import CompanyLogo from "@/components/ui/CompanyLogo";
import StatusBadge from "@/components/ui/StatusBadge";
import TextLink from "@/components/ui/TextLink";
import { CtaBand, StandardHeader, mailto } from "./shared";
import { mapProps } from "./home";
import { CLUSTERS, venturesIn, getVenture } from "@/data/ventures";
import { type Locale, getDictionary, pageHref, localePath } from "@/i18n";

export function IndustriesPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <>
      <StandardHeader locale={locale} page="industries" />
      <section className="section">
        <div className="container-x">
          <ol className="grid md:grid-cols-2 gap-4">
            {CLUSTERS.map((c, i) => (
              <li key={c} id={c} className="card p-7 sm:p-8">
                <span className="block text-sm font-semibold text-gold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="display-md mt-2">{d.group.clusters[c].title}</h2>
                <p className="mt-2 text-sand leading-relaxed">{d.group.clusters[c].body}</p>
                <p className="mt-6 text-sm text-muted">{d.industries.companies}</p>
                <ul className="mt-2 border-t border-line">
                  {venturesIn(c).map((v) => (
                    <li key={v.id} className="border-b border-line">
                      <a href={localePath(locale, `/group/${v.slug}/`)} className="group flex items-center gap-3 py-3">
                        <CompanyLogo src={v.logo} name={v.name} size={34} />
                        <span className="flex-1 min-w-0">
                          <span className="block text-ivory font-semibold group-hover:text-gold-light transition-colors" dir="ltr">
                            {v.name}
                          </span>
                          <span className="block text-sm text-muted">{v.sector[locale]}</span>
                          {v.status && (
                            <span className="block mt-1.5">
                              <StatusBadge status={v.status} label={d.group.status[v.status]} />
                            </span>
                          )}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-muted max-w-3xl">{d.industries.note}</p>
        </div>
      </section>
      <CtaBand alt locale={locale} title={d.home.contactTitle} body={d.home.contactLead} secondary={{ label: d.nav.items.ecosystem, href: pageHref(locale, "ecosystem") }} />
    </>
  );
}

export function EcosystemPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <>
      <StandardHeader locale={locale} page="ecosystem" />
      <section className="section overflow-hidden" aria-labelledby="eco-map">
        <div className="container-x">
          <h2 id="eco-map" className="sr-only">
            {d.ecosystem.mapTitle}
          </h2>
          <EcosystemMap {...mapProps(locale)} />
          {/* On small screens the map's company markers are too small to tap: list them by sector. */}
          <div className="md:hidden mt-10 grid gap-6">
            {CLUSTERS.map((c) => (
              <div key={c}>
                <h3 className="text-gold-light font-semibold">{d.group.clusters[c].title}</h3>
                <ul className="mt-1">
                  {venturesIn(c).map((v) => (
                    <li key={v.id}>
                      <a href={localePath(locale, `/group/${v.slug}/`)} className="flex items-center min-h-11 text-ivory border-b border-line" dir="ltr">
                        {v.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="layers">
        <div className="container-x">
          <SectionHeading title={d.ecosystem.layersTitle} id="layers" />
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {d.ecosystem.layers.map((l, i) => (
              <li key={l.title} className="card p-6">
                <span className="block text-sm font-semibold text-gold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-semibold text-ivory">{l.title}</h3>
                <p className="mt-2 text-sm text-sand leading-relaxed">{l.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand locale={locale} title={d.nav.pages.group} body={d.pages.group.lead} primary={{ label: d.ui.viewAll, href: pageHref(locale, "group") }} secondary={{ label: d.nav.items.sectors, href: pageHref(locale, "industries") }} />
    </>
  );
}

const PILLAR_VENTURE = ["toumaipost", "toumaipay", "toumaihost", "tami-ai", "toumaigo", "toumai-tech"];
const INFRA_VENTURE = ["toumaipost", "toumaipay", "toumaihost"];

export function InnovationPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const n = d.innovation;
  return (
    <>
      <StandardHeader locale={locale} page="innovation" />
      <section className="section" id="technology" aria-labelledby="pillars">
        <div className="container-x">
          <SectionHeading title={n.pillarsTitle} id="pillars" />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {n.pillars.map((p, i) => {
              const v = getVenture(PILLAR_VENTURE[i])!;
              return (
                <li key={p.title}>
                  <a href={localePath(locale, `/group/${v.slug}/`)} className="group card card-link p-7 flex flex-col h-full">
                    <CompanyLogo src={v.logo} name={v.name} size={44} />
                    <h3 className="display-md mt-5 group-hover:text-gold-light transition-colors">{p.title}</h3>
                    <p className="mt-2 text-sand leading-relaxed flex-1">{p.body}</p>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <section className="section section-alt" id="infrastructure" aria-labelledby="infrastructure-title">
        <div className="container-x">
          <SectionHeading title={n.infrastructureTitle} lead={n.infrastructureLead} id="infrastructure-title" />
          <ol className="grid md:grid-cols-3 gap-4">
            {n.infrastructure.map((x, i) => {
              const v = getVenture(INFRA_VENTURE[i])!;
              return (
                <li key={x.title} className="card p-7 flex flex-col">
                  <span className="block text-sm font-semibold text-gold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="display-md mt-2">{x.title}</h3>
                  <p className="mt-2 text-sand leading-relaxed flex-1">{x.body}</p>
                  <TextLink href={localePath(locale, `/group/${v.slug}/`)} className="mt-5 text-sm">
                    <span dir="ltr">{v.name}</span>
                  </TextLink>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
      <section className="section" id="approach" aria-labelledby="approach-title">
        <div className="container-x grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-16">
          <h2 id="approach-title" className="display-lg">
            {n.principlesTitle}
          </h2>
          <ul className="divide-y divide-line border-y border-line">
            {n.principles.map((p) => (
              <li key={p.title} className="py-6 grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2 sm:gap-6">
                <h3 className="display-md">{p.title}</h3>
                <p className="text-sand leading-relaxed">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand alt locale={locale} title={d.nav.pages.partnerships} body={d.pages.partnerships.lead} primary={{ label: d.partnerships.cta, href: mailto(d.contact.inquiries[0].subject) }} secondary={{ label: d.nav.items.academy, href: pageHref(locale, "academy") }} />
    </>
  );
}

export function InvestmentPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const i = d.investment;
  return (
    <>
      <StandardHeader locale={locale} page="investment" />
      <section className="section" id="approach" aria-labelledby="role">
        <div className="container-x grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-16">
          <div>
            <h2 id="role" className="display-lg">
              {i.roleTitle}
            </h2>
            <p className="lead mt-5">{i.roleBody}</p>
          </div>
          <div>
            <h3 className="eyebrow mb-2">{i.approachTitle}</h3>
            <ul className="divide-y divide-line border-y border-line">
              {i.approach.map((a) => (
                <li key={a.title} className="py-6 grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2 sm:gap-6">
                  <h4 className="display-md">{a.title}</h4>
                  <p className="text-sand leading-relaxed">{a.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <ActivitySection locale={locale} alt />
      <section className="section" id="opportunities" aria-labelledby="opportunities-title">
        <div className="container-x">
          <SectionHeading title={i.opportunitiesTitle} lead={i.opportunitiesBody} id="opportunities-title" />
          <ul className="grid md:grid-cols-3 gap-4">
            {i.opportunities.map((o) => (
              <li key={o.title} className="card p-7">
                <h3 className="display-md">{o.title}</h3>
                <p className="mt-2 text-sand leading-relaxed">{o.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={mailto(d.contact.inquiries[1].subject)} className="btn btn-primary">
              {i.cta}
            </a>
            <a href={pageHref(locale, "partnerships")} className="btn btn-secondary">
              {d.nav.items.partnerships}
            </a>
          </div>
        </div>
      </section>
      <CtaBand alt locale={locale} title={d.nav.pages.group} body={d.pages.group.lead} primary={{ label: d.ui.viewAll, href: pageHref(locale, "group") }} secondary={{ label: d.nav.items.governance, href: pageHref(locale, "governance") }} />
    </>
  );
}

export function PartnershipsPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const p = d.partnerships;
  return (
    <>
      <StandardHeader locale={locale} page="partnerships" />
      <section className="section" aria-labelledby="types">
        <div className="container-x">
          <SectionHeading title={p.typesTitle} id="types" />
          <ul className="grid md:grid-cols-2 gap-4">
            {p.types.map((t) => (
              <li key={t.title} className="card p-7 sm:p-8">
                <h3 className="display-md">{t.title}</h3>
                <p className="mt-2 text-sand leading-relaxed">{t.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="commit">
        <div className="container-x grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-16">
          <h2 id="commit" className="display-lg">
            {p.principlesTitle}
          </h2>
          <ol className="border-t border-line">
            {p.principles.map((x, n) => (
              <li key={x} className="flex gap-6 py-5 border-b border-line">
                <span className="text-gold font-semibold tabular-nums w-7 shrink-0">{String(n + 1).padStart(2, "0")}</span>
                <span className="text-ivory text-lg">{x}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand locale={locale} title={d.home.contactTitle} body={d.pages.partnerships.lead} primary={{ label: p.cta, href: mailto(d.contact.inquiries[0].subject) }} secondary={{ label: d.nav.items.opportunities, href: pageHref(locale, "investment", "opportunities") }} />
    </>
  );
}

export function AcademyPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const a = d.academy;
  const v = getVenture("toumai-academy")!;
  return (
    <>
      <StandardHeader
        locale={locale}
        page="academy"
        aside={
          <div className="card grid place-items-center w-36 h-36 sm:w-44 sm:h-44">
            <CompanyLogo src={v.logo} name={v.name} size={104} />
          </div>
        }
      />
      <section className="section" aria-labelledby="program">
        <div className="container-x grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-16 items-start">
          <div>
            <p className="eyebrow mb-3">{a.programNote}</p>
            <h2 id="program" className="display-lg">
              {a.programTitle}
            </h2>
          </div>
          <div className="space-y-5 lead">
            {a.body.map((b) => (
              <p key={b.slice(0, 20)}>{b}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="focus">
        <div className="container-x">
          <SectionHeading title={a.focusTitle} id="focus" />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {a.focus.map((f) => (
              <li key={f.title} className="card p-6">
                <h3 className="font-semibold text-gold-light">{f.title}</h3>
                <p className="mt-2 text-sand text-[0.95rem]">{f.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand
        locale={locale}
        title={d.nav.items.academy}
        body={d.home.academyBody}
        primary={{ label: a.cta, href: mailto("Toumai Academy") }}
        secondary={{ label: d.nav.items.careers, href: pageHref(locale, "careers") }}
      />
    </>
  );
}
