import { LEGAL } from "@/config/site";
import { type Locale, getDictionary } from "@/i18n";

/**
 * "Corporate Activities and Business Purpose": the registered corporate
 * purpose of the holding company, kept visibly distinct from the Group's
 * strategic approach.
 */
export default function ActivitySection({ locale, alt = false, showStructure = false }: { locale: Locale; alt?: boolean; showStructure?: boolean }) {
  const a = getDictionary(locale).activity;
  return (
    <section className={`section ${alt ? "section-alt" : ""}`} aria-labelledby="activity-title" id="activity">
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">{a.kicker}</p>
          <h2 id="activity-title" className="display-lg">
            {a.title}
          </h2>
        </div>

        <div className="mt-10 grid lg:grid-cols-2 gap-6">
          <div className="card p-7 sm:p-9">
            <h3 className="eyebrow">{a.registeredLabel}</h3>
            <p className="mt-3 text-sm text-muted">{a.registeredIntro}</p>
            <p className="mt-5 font-display text-[1.4rem] leading-snug text-ivory rtl:font-[family-name:var(--font-arabic)] rtl:text-[1.15rem] rtl:leading-relaxed">{a.statement}</p>
            <p className="mt-6 text-sm text-sand">{a.componentsTitle}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {a.components.map((c) => (
                <li key={c} className="badge !font-medium before:!hidden">
                  {c}
                </li>
              ))}
            </ul>
            {locale !== "fr" && (
              <p className="mt-6 pt-5 border-t border-line text-sm text-muted">
                <span className="block text-sand mb-1">{a.officialWording}</span>
                <span lang="fr" dir="ltr" className="block">
                  «&nbsp;{LEGAL.registeredActivity}&nbsp;»
                </span>
              </p>
            )}
          </div>
          <div className="card p-7 sm:p-9">
            <h3 className="eyebrow">{a.strategyLabel}</h3>
            <p className="mt-5 lead">{a.strategy}</p>
          </div>
        </div>
        <p className="mt-6 text-sm text-muted max-w-3xl">{a.note}</p>

        {showStructure && (
          <div className="mt-16">
            <h3 className="display-md">{a.structureTitle}</h3>
            <p className="mt-3 text-sand max-w-3xl">{a.parentBody}</p>
            <ol className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {a.structure.map((s, i) => (
                <li key={s.title} className="card p-6">
                  <span className="block text-sm font-semibold text-gold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-2 font-semibold text-ivory">{s.title}</p>
                  <p className="mt-2 text-sm text-sand leading-relaxed">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
