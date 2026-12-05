import PageHeader from "@/components/ui/PageHeader";
import { pageCrumbs } from "./shared";
import { BRAND, LEGAL, CONTACT, HOSTING } from "@/config/site";
import { type Locale, getDictionary } from "@/i18n";

export type PolicyKey = "privacy" | "terms" | "cookies";

export function LegalNoticePage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const n = d.legal.notice;
  const m = d.pages.legal;
  const { crumbs, script } = pageCrumbs(locale, "legal");
  const rows: [string, React.ReactNode][] = [
    [n.name, <strong key="n" className="text-ivory font-semibold">{LEGAL.name}</strong>],
    [n.brand, BRAND.name],
    [n.form, LEGAL.form[locale]],
    [n.rccm, <span key="r" className="ltr">{LEGAL.rccm}</span>],
    [n.nif, <span key="f" className="ltr">{LEGAL.nif}</span>],
    [n.address, <span key="a" lang="fr">{LEGAL.address.full}</span>],
    [n.email, <a key="e" href={`mailto:${CONTACT.email}`} className="text-gold-light hover:text-white ltr">{CONTACT.email}</a>],
    [
      n.activity,
      <span key="act" className="block">
        <span lang="fr" className="text-ivory">« {LEGAL.registeredActivity} »</span>
        {n.activityNote && <span className="block mt-2 text-sm text-muted">{n.activityNote}</span>}
      </span>,
    ],
    [n.hosting, `${HOSTING.name} — ${HOSTING.address}`],
  ];
  return (
    <>
      {script}
      <PageHeader crumbs={crumbs} kicker={m.kicker} heading={m.heading} lead={m.lead} />
      <section className="section">
        <div className="container-x max-w-4xl">
          <p className="text-sm text-muted">{d.legal.updated}</p>
          <p className="lead mt-4">{n.intro}</p>
          <dl className="mt-8 panel overflow-hidden divide-y divide-gold/10">
            {rows.map(([k, v]) => (
              <div key={k} className="grid sm:grid-cols-[13rem_minmax(0,1fr)] gap-1 sm:gap-6 px-6 py-5">
                <dt className="text-sm text-gold font-semibold">{k}</dt>
                <dd className="text-sand">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="prose-legal">
            <h2>{n.ip.title}</h2>
            <p>{n.ip.body}</p>
            <h2>{n.history.title}</h2>
            <p>{n.history.body}</p>
          </div>
        </div>
      </section>
    </>
  );
}

export function PolicyPage({ locale, page }: { locale: Locale; page: PolicyKey }) {
  const d = getDictionary(locale);
  const c = d.legal[page];
  const m = d.pages[page];
  const { crumbs, script } = pageCrumbs(locale, page);
  return (
    <>
      {script}
      <PageHeader crumbs={crumbs} kicker={m.kicker} heading={m.heading} />
      <section className="section">
        <div className="container-x max-w-3xl prose-legal">
          <p className="text-sm !text-muted">{d.legal.updated}</p>
          <p className="lead mt-4">{c.intro}</p>
          {c.sections.map((s) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              <p>{s.body}</p>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
