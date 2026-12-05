import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Constellation from "@/components/ui/Constellation";
import ActivitySection from "@/components/ui/ActivitySection";
import EcosystemMap from "@/components/ui/EcosystemMap";
import AfricaMap from "@/components/ui/AfricaMap";
import CompanyLogo from "@/components/ui/CompanyLogo";
import SectionHeading from "@/components/ui/SectionHeading";
import { CtaBand } from "./shared";
import { ASSETS } from "@/config/site";
import { listedVentures, venturesIn, CLUSTERS } from "@/data/ventures";
import { type Locale, getDictionary, pageHref, localePath } from "@/i18n";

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
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[100svh] flex flex-col overflow-hidden glow-top">
        <Constellation />
        <div className="absolute inset-0 grain pointer-events-none" aria-hidden="true" />
        <Image
          src={ASSETS.logo}
          alt=""
          width={720}
          height={720}
          priority
          className="pointer-events-none select-none absolute -end-[14rem] sm:-end-24 top-1/2 -translate-y-1/2 w-[34rem] sm:w-[44rem] max-w-none opacity-[0.07]"
        />
        <div className="container-x relative flex-1 flex flex-col justify-center pt-32 pb-16">
          <p className="kicker mb-7 enter">{h.heroKicker}</p>
          <h1 className="display-xl text-ivory max-w-[19ch] enter enter-2">{h.heroTitle}</h1>
          <p className="lead mt-8 max-w-2xl enter enter-3">{h.heroLead}</p>
          <div className="mt-10 flex flex-wrap gap-3 enter enter-3">
            <a href={pageHref(locale, "group")} className="btn btn-primary">
              {h.heroPrimary} <ArrowRight className="w-4 h-4 rtl-flip" aria-hidden="true" />
            </a>
            <a href={pageHref(locale, "contact")} className="btn btn-ghost">{h.heroSecondary}</a>
          </div>
          <p className="mt-10 text-sm text-muted enter enter-3">{h.heroLegal}</p>
        </div>
        <div className="relative border-t border-gold/10 bg-night/60 backdrop-blur-sm">
          <ul className="container-x grid md:grid-cols-3">
            {h.pillars.map((p, i) => (
              <li key={p.title} className={`py-7 md:py-9 ${i > 0 ? "md:border-s border-t md:border-t-0 border-gold/10 md:ps-8" : ""} ${i < 2 ? "md:pe-8" : ""}`}>
                <p className="font-display text-2xl text-gold-light">{p.title}</p>
                <p className="mt-2 text-sand text-[0.95rem] leading-relaxed">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ActivitySection locale={locale} showStructure={false} />

      {/* Group */}
      <section className="section border-t border-gold/10" aria-labelledby="home-group">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <SectionHeading kicker={d.nav.pages.group} title={h.groupTitle} lead={h.groupLead} id="home-group" />
            <a href={pageHref(locale, "group")} className="link-arrow reveal mb-16">
              {d.ui.viewAll} <span aria-hidden="true" className="rtl-flip inline-block">→</span>
            </a>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-gold/12 border border-gold/12 rounded-2xl overflow-hidden">
            {listedVentures.map((v) => (
              <li key={v.id} className="bg-night">
                <a href={localePath(locale, `/group/${v.slug}/`)} className="group flex flex-col h-full p-6 sm:p-7 hover:bg-night-2 transition-colors">
                  <CompanyLogo src={v.logo} name={v.name} size={52} />
                  <span className="mt-5 font-display text-xl text-ivory group-hover:text-gold-light transition-colors" dir="ltr">{v.name}</span>
                  <span className="mt-1 text-sm text-muted leading-snug">{v.sector[locale]}</span>
                </a>
              </li>
            ))}
            <li className="bg-night">
              <a href={pageHref(locale, "group")} className="flex h-full min-h-40 items-center justify-center p-6 text-gold-light hover:bg-night-2 transition-colors font-semibold text-center">
                {d.ui.viewAll} <span aria-hidden="true" className="rtl-flip inline-block ms-2">→</span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* Ecosystem */}
      <section className="section border-t border-gold/10 overflow-hidden" aria-labelledby="home-eco">
        <div className="container-x">
          <SectionHeading kicker={d.nav.pages.ecosystem} title={h.ecosystemTitle} lead={h.ecosystemLead} id="home-eco" />
          <EcosystemMap {...mapProps(locale)} />
        </div>
      </section>

      {/* Industries */}
      <section className="section border-t border-gold/10" aria-labelledby="home-ind">
        <div className="container-x">
          <SectionHeading kicker={d.nav.pages.industries} title={h.industriesTitle} lead={h.industriesLead} id="home-ind" />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CLUSTERS.map((c) => (
              <li key={c} className="reveal panel p-7">
                <h3 className="display-md text-ivory">{d.group.clusters[c].title}</h3>
                <p className="mt-3 text-sand leading-relaxed">{d.group.clusters[c].body}</p>
                <p className="mt-5 text-sm text-gold" dir="ltr">{venturesIn(c).map((v) => v.name).join(" · ")}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Origin */}
      <section className="section border-t border-gold/10 overflow-hidden" aria-labelledby="home-origin">
        <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
          <div className="reveal">
            <p className="kicker mb-4">{d.about.nameTitle}</p>
            <h2 id="home-origin" className="display-lg text-ivory">{h.originTitle}</h2>
            <p className="lead mt-6">{h.originBody}</p>
            <a href={pageHref(locale, "about")} className="link-arrow mt-8">
              {d.nav.pages.about} <span aria-hidden="true" className="rtl-flip inline-block">→</span>
            </a>
          </div>
          <div className="reveal">
            <AfricaMap label={h.originMap} chadLabel={h.chad} />
          </div>
        </div>
      </section>

      {/* Academy + partnerships */}
      <section className="section border-t border-gold/10">
        <div className="container-x grid md:grid-cols-2 gap-4">
          <a href={pageHref(locale, "academy")} className="reveal panel panel-hover p-9 sm:p-12 flex flex-col">
            <CompanyLogo src="/logos/TAcademy.webp" name="Toumai Academy" size={56} />
            <h2 className="display-md text-ivory mt-7">{h.academyTitle}</h2>
            <p className="text-sand mt-3 leading-relaxed flex-1">{h.academyBody}</p>
            <span className="link-arrow mt-7 text-sm">{d.ui.learnMore} <span aria-hidden="true" className="rtl-flip inline-block">→</span></span>
          </a>
          <a href={pageHref(locale, "partnerships")} className="reveal panel panel-hover p-9 sm:p-12 flex flex-col">
            <svg viewBox="0 0 56 56" className="w-14 h-14 text-gold" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <circle cx="20" cy="28" r="14" />
              <circle cx="36" cy="28" r="14" />
            </svg>
            <h2 className="display-md text-ivory mt-7">{d.nav.pages.partnerships}</h2>
            <p className="text-sand mt-3 leading-relaxed flex-1">{d.pages.partnerships.lead}</p>
            <span className="link-arrow mt-7 text-sm">{d.ui.learnMore} <span aria-hidden="true" className="rtl-flip inline-block">→</span></span>
          </a>
        </div>
      </section>

      <CtaBand locale={locale} title={h.ctaTitle} body={h.ctaBody} secondary={{ label: d.nav.pages.investment, href: pageHref(locale, "investment") }} />
    </>
  );
}
