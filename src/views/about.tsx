import SectionHeading from "@/components/ui/SectionHeading";
import AfricaMap from "@/components/ui/AfricaMap";
import TextLink from "@/components/ui/TextLink";
import { CtaBand, StandardHeader } from "./shared";
import { type Locale, getDictionary, pageHref } from "@/i18n";

export function AboutPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const a = d.about;
  return (
    <>
      <StandardHeader locale={locale} page="about" />

      <section className="section" aria-labelledby="story">
        <div className="container-x grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-12 lg:gap-16">
          <div>
            <h2 id="story" className="display-lg mb-6">
              {a.storyTitle}
            </h2>
            <div className="space-y-5 lead">
              {a.story.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
          <aside className="card p-7 sm:p-8 self-start" aria-labelledby="profile">
            <h2 id="profile" className="display-md mb-4">
              {a.profileTitle}
            </h2>
            <dl className="divide-y divide-line">
              {a.profile.map((r) => (
                <div key={r.label} className="py-3.5 grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4">
                  <dt className="text-sm text-muted">{r.label}</dt>
                  <dd className="text-ivory">{r.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-col gap-3">
              <TextLink href={pageHref(locale, "governance")} className="text-sm">
                {d.nav.items.governance}
              </TextLink>
              <TextLink href={pageHref(locale, "legal")} className="text-sm">
                {d.nav.pages.legal}
              </TextLink>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="name">
        <div className="container-x grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 id="name" className="display-lg">
              {d.home.nameTitle}
            </h2>
            <p className="lead mt-5">{d.home.nameBody}</p>
          </div>
          <AfricaMap caption={d.home.mapCaption} chadLabel={d.home.chad} capitalLabel={locale === "ar" ? "نجامينا" : "N’Djamena"} />
        </div>
      </section>

      <section className="section" aria-labelledby="vision">
        <div className="container-x [&>*]:max-w-4xl">
          <p className="eyebrow mb-4" id="vision">
            {a.visionTitle}
          </p>
          <p className="display-lg">{a.vision}</p>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="mission">
        <div className="container-x">
          <SectionHeading title={a.missionTitle} id="mission" />
          <ul className="grid md:grid-cols-2 gap-4">
            {a.mission.map((x) => (
              <li key={x.title} className="card p-7">
                <h3 className="display-md">{x.title}</h3>
                <p className="mt-2 text-sand leading-relaxed">{x.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="values">
        <div className="container-x">
          <SectionHeading title={a.valuesTitle} id="values" />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 border-t border-line">
            {a.values.map((x) => (
              <li key={x.title} className="py-6 border-b border-line">
                <h3 className="font-semibold text-gold-light">{x.title}</h3>
                <p className="mt-1.5 text-sand">{x.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand alt locale={locale} title={d.nav.items.companies} body={d.pages.group.lead} primary={{ label: d.home.heroPrimary, href: pageHref(locale, "group") }} secondary={{ label: d.ui.contactUs, href: pageHref(locale, "contact") }} />
    </>
  );
}
