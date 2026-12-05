import { CONTACT } from "@/config/site";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import EcosystemMap from "@/components/ui/EcosystemMap";
import ActivitySection from "@/components/ui/ActivitySection";
import CompanyLogo from "@/components/ui/CompanyLogo";
import { CtaBand, pageCrumbs } from "./shared";
import { mapProps } from "./home";
import { CLUSTERS, venturesIn, getVenture } from "@/data/ventures";
import { type Locale, getDictionary, pageHref, localePath } from "@/i18n";

const mail = (subject: string) => `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`;

export function IndustriesPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const m = d.pages.industries;
  const { crumbs, script } = pageCrumbs(locale, "industries");
  return (
    <>
      {script}
      <PageHeader crumbs={crumbs} kicker={m.kicker} heading={m.heading} lead={m.lead} />
      <section className="section">
        <div className="container-x">
          <ol className="grid md:grid-cols-2 gap-5">
            {CLUSTERS.map((c) => (
              <li key={c} id={c} className="reveal panel p-8 sm:p-10">
                <h2 className="display-md text-ivory">{d.group.clusters[c].title}</h2>
                <p className="mt-3 text-sand leading-relaxed">{d.group.clusters[c].body}</p>
                <p className="mt-7 text-xs text-muted font-semibold uppercase tracking-[0.16em] rtl:tracking-normal">{d.industries.companies}</p>
                <ul className="mt-3 space-y-2">
                  {venturesIn(c).map((v) => (
                    <li key={v.id}>
                      <a href={localePath(locale, `/group/${v.slug}/`)} className="flex items-center gap-3 p-2 -mx-2 rounded-xl hover:bg-gold/8 transition-colors">
                        <CompanyLogo src={v.logo} name={v.name} size={38} />
                        <span>
                          <span className="block text-ivory font-semibold" dir="ltr">{v.name}</span>
                          <span className="block text-sm text-muted">{v.sector[locale]}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-sm text-muted max-w-3xl reveal">{d.industries.note}</p>
        </div>
      </section>
      <CtaBand locale={locale} title={d.home.ctaTitle} body={d.home.ctaBody} />
    </>
  );
}

export function EcosystemPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const m = d.pages.ecosystem;
  const { crumbs, script } = pageCrumbs(locale, "ecosystem");
  return (
    <>
      {script}
      <PageHeader crumbs={crumbs} kicker={m.kicker} heading={m.heading} lead={m.lead} />
      <section className="section overflow-hidden">
        <div className="container-x">
          <EcosystemMap {...mapProps(locale)} />
        </div>
      </section>
      <section className="section border-t border-gold/10" aria-labelledby="layers">
        <div className="container-x">
          <SectionHeading title={d.ecosystem.layersTitle} id="layers" />
          <ul className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {d.ecosystem.layers.map((l) => (
              <li key={l.title} className="reveal panel p-7">
                <h3 className="display-md text-ivory">{l.title}</h3>
                <p className="mt-3 text-sand leading-relaxed">{l.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section border-t border-gold/10" aria-labelledby="clusters">
        <div className="container-x">
          <SectionHeading title={d.group.directoryTitle} id="clusters" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CLUSTERS.map((c) => (
              <div key={c} className="reveal border-t border-gold/30 pt-5">
                <p className="font-semibold text-gold-light">{d.group.clusters[c].title}</p>
                <ul className="mt-3 space-y-1.5">
                  {venturesIn(c).map((v) => (
                    <li key={v.id}>
                      <a href={localePath(locale, `/group/${v.slug}/`)} className="text-sand hover:text-gold-light" dir="ltr">{v.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const PILLAR_VENTURE = ["toumaipost", "toumaipay", "toumaihost", "tami-ai", "toumaigo", "toumai-tech"];

export function InnovationPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const m = d.pages.innovation;
  const { crumbs, script } = pageCrumbs(locale, "innovation");
  return (
    <>
      {script}
      <PageHeader crumbs={crumbs} kicker={m.kicker} heading={m.heading} lead={m.lead} />
      <section className="section" aria-labelledby="pillars">
        <div className="container-x">
          <SectionHeading title={d.innovation.pillarsTitle} id="pillars" />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {d.innovation.pillars.map((p, i) => {
              const v = getVenture(PILLAR_VENTURE[i]);
              return (
                <li key={p.title} className="reveal">
                  <a href={v ? localePath(locale, `/group/${v.slug}/`) : "#"} className="panel panel-hover p-8 flex flex-col h-full">
                    {v && <CompanyLogo src={v.logo} name={v.name} size={48} />}
                    <h3 className="display-md text-ivory mt-6">{p.title}</h3>
                    <p className="mt-3 text-sand leading-relaxed flex-1">{p.body}</p>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <section className="section border-t border-gold/10" aria-labelledby="principles">
        <div className="container-x">
          <SectionHeading title={d.innovation.principlesTitle} id="principles" />
          <ul className="grid md:grid-cols-2 gap-px bg-gold/12 border border-gold/12 rounded-2xl overflow-hidden">
            {d.innovation.principles.map((p) => (
              <li key={p.title} className="bg-night p-8 sm:p-10">
                <h3 className="font-display text-2xl text-gold-light rtl:font-[var(--font-arabic)]">{p.title}</h3>
                <p className="mt-3 text-sand leading-relaxed">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand locale={locale} title={d.nav.pages.partnerships} body={d.pages.partnerships.lead} primary={{ label: d.partnerships.cta, href: mail(d.contact.inquiries[0].subject) }} />
    </>
  );
}

export function InvestmentPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const m = d.pages.investment;
  const i = d.investment;
  const { crumbs, script } = pageCrumbs(locale, "investment");
  return (
    <>
      {script}
      <PageHeader crumbs={crumbs} kicker={m.kicker} heading={m.heading} lead={m.lead} />
      <section className="section" aria-labelledby="role">
        <div className="container-x grid lg:grid-cols-2 gap-12 items-start">
          <div className="reveal">
            <h2 id="role" className="display-lg text-ivory">{i.roleTitle}</h2>
            <p className="lead mt-6">{i.roleBody}</p>
          </div>
          <ul className="space-y-4">
            {i.approach.map((a) => (
              <li key={a.title} className="reveal panel p-7">
                <h3 className="display-md text-ivory">{a.title}</h3>
                <p className="mt-2 text-sand">{a.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="border-t border-gold/10">
        <ActivitySection locale={locale} />
      </div>
      <CtaBand
        locale={locale}
        title={i.opportunitiesTitle}
        body={i.opportunitiesBody}
        primary={{ label: i.cta, href: mail(d.contact.inquiries[1].subject) }}
        secondary={{ label: d.nav.pages.group, href: pageHref(locale, "group") }}
      />
    </>
  );
}

export function PartnershipsPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const m = d.pages.partnerships;
  const p = d.partnerships;
  const { crumbs, script } = pageCrumbs(locale, "partnerships");
  return (
    <>
      {script}
      <PageHeader crumbs={crumbs} kicker={m.kicker} heading={m.heading} lead={m.lead} />
      <section className="section" aria-labelledby="types">
        <div className="container-x">
          <SectionHeading title={p.typesTitle} id="types" />
          <ul className="grid md:grid-cols-2 gap-4">
            {p.types.map((t) => (
              <li key={t.title} className="reveal panel p-8 sm:p-10">
                <h3 className="display-md text-ivory">{t.title}</h3>
                <p className="mt-3 text-sand leading-relaxed">{t.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section border-t border-gold/10" aria-labelledby="commit">
        <div className="container-x grid lg:grid-cols-2 gap-12">
          <h2 id="commit" className="display-lg text-ivory reveal">{p.principlesTitle}</h2>
          <ol className="space-y-0 reveal">
            {p.principles.map((x, n) => (
              <li key={x} className="flex gap-6 py-5 border-b border-gold/12">
                <span className="font-display text-gold text-xl w-8 shrink-0" aria-hidden="true">{["I", "II", "III", "IV"][n]}</span>
                <span className="text-ivory text-lg">{x}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand locale={locale} title={d.home.ctaTitle} body={d.home.ctaBody} primary={{ label: p.cta, href: mail(d.contact.inquiries[0].subject) }} />
    </>
  );
}

export function AcademyPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const m = d.pages.academy;
  const a = d.academy;
  const { crumbs, script } = pageCrumbs(locale, "academy");
  return (
    <>
      {script}
      <PageHeader
        crumbs={crumbs}
        kicker={m.kicker}
        heading={m.heading}
        lead={m.lead}
        aside={
          <div className="panel p-6 grid place-items-center w-40 h-40 sm:w-48 sm:h-48">
            <CompanyLogo src="/logos/TAcademy.webp" name="Toumai Academy" size={112} />
          </div>
        }
      />
      <section className="section" aria-labelledby="program">
        <div className="container-x grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 items-start">
          <div className="reveal panel p-8">
            <p className="kicker mb-3">{a.programNote}</p>
            <h2 id="program" className="display-md text-ivory">{a.programTitle}</h2>
          </div>
          <div className="reveal space-y-5 lead">
            {a.body.map((b) => (
              <p key={b.slice(0, 20)}>{b}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="section border-t border-gold/10" aria-labelledby="focus">
        <div className="container-x">
          <SectionHeading title={a.focusTitle} id="focus" />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gold/12 border border-gold/12 rounded-2xl overflow-hidden">
            {a.focus.map((f) => (
              <li key={f.title} className="bg-night p-7">
                <h3 className="font-semibold text-gold-light">{f.title}</h3>
                <p className="mt-2 text-sand text-[0.95rem]">{f.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand
        locale={locale}
        title={d.home.academyTitle}
        body={d.home.academyBody}
        primary={{ label: a.cta, href: mail("Toumai Academy") }}
        secondary={{ label: d.nav.pages.careers, href: pageHref(locale, "careers") }}
      />
    </>
  );
}
