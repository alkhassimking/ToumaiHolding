import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import ActivitySection from "@/components/ui/ActivitySection";
import AfricaMap from "@/components/ui/AfricaMap";
import CompanyLogo from "@/components/ui/CompanyLogo";
import SectionHeading from "@/components/ui/SectionHeading";
import StatusBadge from "@/components/ui/StatusBadge";
import TextLink from "@/components/ui/TextLink";
import { CONTACT, LEGAL } from "@/config/site";
import { listedVentures, venturesIn, CLUSTERS } from "@/data/ventures";
import { type Locale, getDictionary, pageHref, localePath } from "@/i18n";

/** Props for the interactive ecosystem map (Ecosystem page). */
export function mapProps(locale: Locale) {
  const d = getDictionary(locale);
  return {
    hub: d.ecosystem.hub,
    hubSub: d.ecosystem.hubSub,
    hint: d.ecosystem.hint,
    learnMore: d.ui.learnMore,
    clusters: CLUSTERS.map((id) => ({ id, title: d.group.clusters[id].title })),
    ventures: listedVentures.map((v) => ({
      id: v.id,
      name: v.name,
      cluster: v.cluster,
      sector: v.sector[locale],
      summary: v.summary[locale],
      href: localePath(locale, `/group/${v.slug}/`),
    })),
  };
}

export function HomePage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const h = d.home;
  const capital = locale === "ar" ? "نجامينا" : "N’Djamena";

  return (
    <>
      {/* Hero */}
      <section className="pt-[4.5rem]" aria-labelledby="hero-title">
        <div className="container-x grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-12 lg:gap-16 items-center pt-14 sm:pt-20 pb-14">
          <div>
            <h1 id="hero-title" className="wordmark text-gold-light text-[clamp(3rem,2rem+4.5vw,5.75rem)] leading-none tracking-[0.16em]">
              TOUMAI
            </h1>
            <p className="display-lg mt-7 max-w-[26ch]">{h.heroTitle}</p>
            <div className="mt-7 space-y-3 max-w-2xl">
              {h.heroLead.map((p) => (
                <p key={p.slice(0, 24)} className="lead">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={pageHref(locale, "group")} className="btn btn-primary">
                {h.heroPrimary}
              </a>
              <a href={pageHref(locale, "contact")} className="btn btn-secondary">
                {h.heroSecondary}
              </a>
            </div>
          </div>
          <div className="max-w-[26rem] lg:max-w-none mx-auto w-full">
            <AfricaMap caption={h.mapCaption} chadLabel={h.chad} capitalLabel={capital} eager />
          </div>
        </div>
        <div className="border-t border-line">
          <dl className="container-x grid grid-cols-1 sm:grid-cols-3">
            <div className="py-6 sm:pe-8">
              <dt className="text-sm text-muted">{h.facts.hqLabel}</dt>
              <dd className="mt-1 text-lg text-ivory font-semibold">{h.facts.hqValue}</dd>
            </div>
            <div className="py-6 sm:px-8 border-t sm:border-t-0 sm:border-s border-line">
              <dt className="sr-only">{h.facts.companies}</dt>
              <dd className="text-lg text-ivory">
                <span className="font-semibold">{listedVentures.length}</span> {h.facts.companies}
              </dd>
            </div>
            <div className="py-6 sm:ps-8 border-t sm:border-t-0 sm:border-s border-line">
              <dt className="sr-only">{h.facts.sectors}</dt>
              <dd className="text-lg text-ivory">
                <span className="font-semibold">{CLUSTERS.length}</span> {h.facts.sectors}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* About */}
      <section className="section section-alt" aria-labelledby="home-about">
        <div className="container-x grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-12 lg:gap-16">
          <div>
            <p className="eyebrow mb-4">{d.nav.items.about}</p>
            <h2 id="home-about" className="display-lg">
              {h.introTitle}
            </h2>
            <div className="mt-6 space-y-4">
              {h.introBody.map((p) => (
                <p key={p.slice(0, 24)} className="lead">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <TextLink href={pageHref(locale, "about")}>{d.nav.items.about}</TextLink>
              <TextLink href={pageHref(locale, "governance")}>{d.nav.items.governance}</TextLink>
            </div>
          </div>
          <aside className="card p-7 sm:p-8 self-start">
            <h3 className="display-md">{h.nameTitle}</h3>
            <p className="mt-3 text-sand leading-relaxed">{h.nameBody}</p>
          </aside>
        </div>
      </section>

      <ActivitySection locale={locale} />

      {/* Companies by sector */}
      <section className="section section-alt" aria-labelledby="home-group">
        <div className="container-x">
          <SectionHeading eyebrow={d.nav.items.companies} title={h.groupTitle} lead={h.groupLead} id="home-group" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CLUSTERS.map((c) => (
              <div key={c} className="card p-6">
                <h3 className="text-gold-light font-semibold">{d.group.clusters[c].title}</h3>
                <ul className="mt-4 space-y-1">
                  {venturesIn(c).map((v) => (
                    <li key={v.id}>
                      <a href={localePath(locale, `/group/${v.slug}/`)} className="group flex items-center gap-3 py-2 -mx-2 px-2 rounded-[3px] hover:bg-ivory/5 transition-colors">
                        <CompanyLogo src={v.logo} name={v.name} size={36} />
                        <span className="min-w-0 flex-1">
                          <span className="block text-ivory font-semibold group-hover:text-gold-light transition-colors" dir="ltr">
                            {v.name}
                          </span>
                          <span className="block text-sm text-muted leading-snug">{v.sector[locale]}</span>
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
              </div>
            ))}
          </div>
          <div className="mt-8">
            <TextLink href={pageHref(locale, "group")}>{d.ui.viewAll}</TextLink>
          </div>
        </div>
      </section>

      {/* Ecosystem */}
      <section className="section" aria-labelledby="home-eco">
        <div className="container-x">
          <SectionHeading eyebrow={d.nav.items.ecosystem} title={h.ecosystemTitle} lead={h.ecosystemLead} id="home-eco" />
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {d.ecosystem.layers.map((l, i) => (
              <li key={l.title} className="card p-6">
                <span className="block text-sm font-semibold text-gold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-semibold text-ivory">{l.title}</h3>
                <p className="mt-2 text-sm text-sand leading-relaxed">{l.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <TextLink href={pageHref(locale, "ecosystem")}>{h.ecosystemCta}</TextLink>
          </div>
        </div>
      </section>

      {/* Innovation */}
      <section className="section section-alt" aria-labelledby="home-innovation">
        <div className="container-x">
          <SectionHeading eyebrow={d.nav.menus.innovation.label} title={h.innovationTitle} lead={h.innovationLead} id="home-innovation" />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {d.innovation.principles.map((p) => (
              <li key={p.title} className="card p-6">
                <h3 className="font-semibold text-ivory">{p.title}</h3>
                <p className="mt-2 text-sm text-sand leading-relaxed">{p.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <TextLink href={pageHref(locale, "innovation")}>{d.nav.items.technology}</TextLink>
            <TextLink href={pageHref(locale, "innovation", "infrastructure")}>{d.nav.items.infrastructure}</TextLink>
          </div>
        </div>
      </section>

      {/* Investment */}
      <section className="section" aria-labelledby="home-investment">
        <div className="container-x grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-16">
          <div>
            <p className="eyebrow mb-4">{d.nav.menus.business.label}</p>
            <h2 id="home-investment" className="display-lg">
              {h.investmentTitle}
            </h2>
            <p className="lead mt-4">{h.investmentLead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={pageHref(locale, "investment", "opportunities")} className="btn btn-primary">
                {d.nav.items.opportunities}
              </a>
              <a href={pageHref(locale, "investment")} className="btn btn-secondary">
                {d.nav.items.approach}
              </a>
            </div>
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {d.investment.approach.map((a) => (
              <li key={a.title} className="py-6 grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2 sm:gap-6">
                <h3 className="display-md">{a.title}</h3>
                <p className="text-sand leading-relaxed">{a.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Partnerships, Academy, News, Careers */}
      <section className="section section-alt" aria-label={`${d.nav.items.partnerships}, ${d.nav.items.academy}, ${d.nav.items.news}, ${d.nav.items.careers}`}>
        <div className="container-x grid sm:grid-cols-2 gap-4">
          {[
            { title: d.nav.items.partnerships, body: h.partnersBody, href: pageHref(locale, "partnerships") },
            { title: d.nav.items.academy, body: h.academyBody, href: pageHref(locale, "academy") },
            { title: d.nav.items.news, body: h.newsBody, href: pageHref(locale, "news") },
            { title: d.nav.items.careers, body: h.careersBody, href: pageHref(locale, "careers") },
          ].map((x) => (
            <a key={x.href} href={x.href} className="group card card-link p-7 sm:p-8 flex flex-col">
              <h2 className="display-md group-hover:text-gold-light transition-colors">{x.title}</h2>
              <p className="mt-3 text-sand leading-relaxed flex-1">{x.body}</p>
              <span className="text-link mt-6 text-sm">
                {d.ui.learnMore}
                <ArrowRight className="w-4 h-4 rtl-flip" strokeWidth={1.75} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Contact & corporate information */}
      <section className="section" aria-labelledby="home-contact">
        <div className="container-x grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-16">
          <div>
            <p className="eyebrow mb-4">{d.nav.menus.contact.label}</p>
            <h2 id="home-contact" className="display-lg">
              {h.contactTitle}
            </h2>
            <p className="lead mt-4">{h.contactLead}</p>
            <div className="mt-8">
              <a href={pageHref(locale, "contact")} className="btn btn-primary">
                {d.ui.contactUs}
              </a>
            </div>
          </div>
          <div className="card p-7 sm:p-8">
            <p className="font-semibold text-ivory">{LEGAL.name}</p>
            <address className="not-italic mt-5 space-y-4">
              <p className="flex gap-3 text-sand">
                <MapPin className="w-5 h-5 text-gold mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span lang="fr">{LEGAL.address.full}</span>
              </p>
              <p className="flex gap-3 items-center">
                <Mail className="w-5 h-5 text-gold shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <a href={`mailto:${CONTACT.email}`} className="text-gold-light hover:text-white ltr">
                  {CONTACT.email}
                </a>
              </p>
              {CONTACT.phones.map((ph) => (
                <p key={ph.href} className="flex gap-3 items-center">
                  <Phone className="w-5 h-5 text-gold shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <a href={ph.href} className="text-ivory hover:text-gold-light ltr">
                    {ph.display}
                  </a>
                </p>
              ))}
            </address>
            <dl className="mt-6 pt-5 border-t border-line grid sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-muted">RCCM</dt>
                <dd className="text-ivory ltr mt-0.5">{LEGAL.rccm}</dd>
              </div>
              <div>
                <dt className="text-muted">NIF</dt>
                <dd className="text-ivory ltr mt-0.5">{LEGAL.nif}</dd>
              </div>
            </dl>
            <div className="mt-6">
              <TextLink href={pageHref(locale, "governance", "corporate-information")} className="text-sm">
                {d.nav.items.corporateInfo}
              </TextLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
