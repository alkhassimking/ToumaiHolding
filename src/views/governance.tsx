import SectionHeading from "@/components/ui/SectionHeading";
import ActivitySection from "@/components/ui/ActivitySection";
import { CorporateTable } from "./legal";
import { CtaBand, StandardHeader } from "./shared";
import { type Locale, getDictionary, pageHref } from "@/i18n";

export function GovernancePage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const g = d.governance;
  return (
    <>
      <StandardHeader locale={locale} page="governance" />

      <section className="section" aria-labelledby="structure">
        <div className="container-x">
          <SectionHeading title={g.structureTitle} id="structure" />
          <ul className="grid md:grid-cols-3 gap-4">
            {g.structure.map((s) => (
              <li key={s.title} className="card p-7">
                <h3 className="display-md">{s.title}</h3>
                <p className="mt-3 text-sand leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="principles">
        <div className="container-x grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-16">
          <h2 id="principles" className="display-lg">
            {g.principlesTitle}
          </h2>
          <ul className="divide-y divide-line border-y border-line">
            {g.principles.map((p) => (
              <li key={p.title} className="py-6 grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2 sm:gap-6">
                <h3 className="display-md">{p.title}</h3>
                <p className="text-sand leading-relaxed">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="relationships">
        <div className="container-x [&>*]:max-w-4xl">
          <h2 id="relationships" className="display-lg">
            {g.relationshipsTitle}
          </h2>
          <p className="lead mt-5">{g.relationshipsBody}</p>
        </div>
      </section>

      <ActivitySection locale={locale} alt showStructure />

      <section className="section" id="corporate-information" aria-labelledby="corporate-information-title">
        <div className="container-x [&>*]:max-w-4xl">
          <h2 id="corporate-information-title" className="display-lg">
            {g.infoTitle}
          </h2>
          <p className="lead mt-4">{g.infoIntro}</p>
          <CorporateTable locale={locale} className="mt-8" />
        </div>
      </section>

      <CtaBand alt locale={locale} title={d.home.contactTitle} body={d.home.contactLead} secondary={{ label: d.nav.pages.legal, href: pageHref(locale, "legal") }} />
    </>
  );
}
