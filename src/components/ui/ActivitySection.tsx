import { LEGAL } from "@/config/site";
import { type Locale, getDictionary } from "@/i18n";

/** "Areas of Activity & Expertise" — the registered business activity of the holding company. */
export default function ActivitySection({ locale, headingLevel = 2, showStructure = true }: { locale: Locale; headingLevel?: 2 | 3; showStructure?: boolean }) {
  const a = getDictionary(locale).activity;
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <section className="section relative overflow-hidden" aria-labelledby="activity-title" id="activity">
      <div className="absolute inset-0 glow-top pointer-events-none" aria-hidden="true" />
      <div className="container-x relative">
        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-16 items-start">
          <div className="reveal lg:sticky lg:top-28">
            <p className="kicker mb-4">{a.registeredBadge}</p>
            <H id="activity-title" className="display-lg text-ivory">{a.title}</H>
            <p className="lead mt-6">{a.intro}</p>
            <blockquote className="mt-8 border-s-2 border-gold/70 ps-6">
              <p className="font-display text-[1.45rem] leading-snug text-ivory">{a.statement}</p>
            </blockquote>
            {locale !== "fr" && (
              <p className="mt-6 text-sm text-muted" lang="fr" dir="ltr">
                <span className="text-sand">{a.officialWording} — </span>« {LEGAL.registeredActivity} »
              </p>
            )}
          </div>
          <ul className="grid sm:grid-cols-2 gap-4">
            {a.cards.map((c, i) => (
              <li key={c.title} className={`reveal panel p-7 ${i === a.cards.length - 1 ? "sm:col-span-2" : ""}`}>
                <svg viewBox="0 0 40 40" className="w-9 h-9 mb-5 text-gold" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M20 4 36 32H4Z" opacity=".9" />
                  <path d="M20 14 29 30H11Z" opacity=".55" />
                  <circle cx="20" cy="24" r="2" fill="currentColor" stroke="none" />
                </svg>
                <h3 className="display-md text-ivory">{c.title}</h3>
                <p className="mt-3 text-sand leading-relaxed">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>

        {showStructure && (
          <div className="mt-20 reveal">
            <h3 className="display-md text-ivory mb-3">{a.structureTitle}</h3>
            <p className="text-sand max-w-3xl mb-10">{a.parentBody}</p>
            <ol className="grid md:grid-cols-4 gap-px bg-gold/15 rounded-2xl overflow-hidden border border-gold/15">
              {a.structure.map((s, i) => (
                <li key={s.title} className="bg-night-2 p-6 relative">
                  <span className="block font-display text-gold text-lg mb-2" aria-hidden="true">{["I", "II", "III", "IV"][i]}</span>
                  <p className="font-semibold text-ivory">{s.title}</p>
                  <p className="mt-2 text-sm text-sand leading-relaxed">{s.body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-muted max-w-3xl">{a.note}</p>
          </div>
        )}
      </div>
    </section>
  );
}
