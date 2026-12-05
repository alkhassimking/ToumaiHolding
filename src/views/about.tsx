import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import ActivitySection from "@/components/ui/ActivitySection";
import AfricaMap from "@/components/ui/AfricaMap";
import { CtaBand, pageCrumbs } from "./shared";
import { type Locale, getDictionary, pageHref } from "@/i18n";

export function AboutPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const a = d.about;
  const m = d.pages.about;
  const { crumbs, script } = pageCrumbs(locale, "about");
  return (
    <>
      {script}
      <PageHeader crumbs={crumbs} kicker={m.kicker} heading={m.heading} lead={m.lead} />

      <section className="section" aria-labelledby="story">
        <div className="container-x grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-14">
          <div className="reveal">
            <h2 id="story" className="display-lg text-ivory mb-8">{a.storyTitle}</h2>
            <div className="space-y-5 lead">
              {a.story.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
          <aside className="reveal panel p-8 self-start" aria-labelledby="profile">
            <h2 id="profile" className="display-md text-ivory mb-6">{a.profileTitle}</h2>
            <dl className="divide-y divide-gold/10">
              {a.profile.map((r) => (
                <div key={r.label} className="py-3.5 grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4">
                  <dt className="text-sm text-muted">{r.label}</dt>
                  <dd className="text-ivory">{r.value}</dd>
                </div>
              ))}
            </dl>
            <a href={pageHref(locale, "legal")} className="link-arrow text-sm mt-6">
              {d.nav.pages.legal} <span aria-hidden="true" className="rtl-flip inline-block">→</span>
            </a>
          </aside>
        </div>
      </section>

      <section className="section border-t border-gold/10 overflow-hidden" aria-labelledby="name">
        <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
          <div className="reveal">
            <p className="kicker mb-4">{a.nameTitle}</p>
            <h2 id="name" className="display-lg text-ivory">{d.home.originTitle}</h2>
            <p className="lead mt-6">{a.nameBody}</p>
          </div>
          <div className="reveal">
            <AfricaMap label={d.home.originMap} chadLabel={d.home.chad} />
          </div>
        </div>
      </section>

      <section className="section border-t border-gold/10" aria-labelledby="vision">
        <div className="container-x">
          <div className="reveal max-w-4xl">
            <p className="kicker mb-5" id="vision">{a.visionTitle}</p>
            <blockquote className="font-display text-[clamp(1.8rem,1.2rem+2vw,3rem)] leading-[1.2] text-ivory rtl:font-[var(--font-arabic)]">
              <span className="gold-text">“</span>
              {a.vision}
              <span className="gold-text">”</span>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="section border-t border-gold/10" aria-labelledby="mission">
        <div className="container-x">
          <SectionHeading title={a.missionTitle} id="mission" />
          <ul className="grid md:grid-cols-2 gap-4">
            {a.mission.map((x) => (
              <li key={x.title} className="reveal panel p-8">
                <h3 className="display-md text-ivory">{x.title}</h3>
                <p className="mt-3 text-sand leading-relaxed">{x.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section border-t border-gold/10" aria-labelledby="values">
        <div className="container-x">
          <SectionHeading title={a.valuesTitle} id="values" />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gold/12 border border-gold/12 rounded-2xl overflow-hidden">
            {a.values.map((x) => (
              <li key={x.title} className="bg-night p-8">
                <h3 className="font-display text-2xl text-gold-light">{x.title}</h3>
                <p className="mt-2 text-sand">{x.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="border-t border-gold/10">
        <ActivitySection locale={locale} />
      </div>

      <CtaBand locale={locale} title={d.home.ctaTitle} body={d.home.ctaBody} secondary={{ label: d.nav.pages.group, href: pageHref(locale, "group") }} />
    </>
  );
}
