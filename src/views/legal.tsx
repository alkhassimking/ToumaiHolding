import { StandardHeader } from "./shared";
import { BRAND, LEGAL, CONTACT, HOSTING } from "@/config/site";
import { type Locale, getDictionary } from "@/i18n";
import type { ReactNode } from "react";

export type PolicyKey = "privacy" | "terms" | "cookies";

/** Official identification of TOUMAI HOLDING CAPITAL (governance and legal notice). */
export function CorporateTable({ locale, withActivity = false, className = "" }: { locale: Locale; withActivity?: boolean; className?: string }) {
  const n = getDictionary(locale).legal.notice;
  const rows: [string, ReactNode][] = [
    [n.name, <strong key="n" className="text-ivory font-semibold">{LEGAL.name}</strong>],
    [n.brand, BRAND.name],
    [n.form, LEGAL.form[locale]],
    [n.rccm, <span key="r" className="ltr">{LEGAL.rccm}</span>],
    [n.nif, <span key="f" className="ltr">{LEGAL.nif}</span>],
    [n.address, <span key="a" lang="fr">{LEGAL.address.full}</span>],
    [n.email, <a key="e" href={`mailto:${CONTACT.email}`} className="text-gold-light hover:text-white ltr">{CONTACT.email}</a>],
    [
      n.phone,
      <span key="p" className="flex flex-col">
        {CONTACT.phones.map((p) => (
          <a key={p.href} href={p.href} className="text-ivory hover:text-gold-light ltr">
            {p.display}
          </a>
        ))}
      </span>,
    ],
  ];
  if (withActivity) {
    rows.push([
      n.activity,
      <span key="act" className="block">
        <span lang="fr" className="text-ivory">
          «&nbsp;{LEGAL.registeredActivity}&nbsp;»
        </span>
        {n.activityNote && <span className="block mt-2 text-sm text-muted">{n.activityNote}</span>}
      </span>,
    ]);
  }
  return (
    <dl className={`card divide-y divide-line ${className}`}>
      {rows.map(([k, v]) => (
        <div key={k} className="grid sm:grid-cols-[12rem_minmax(0,1fr)] gap-1 sm:gap-6 px-6 py-4">
          <dt className="text-sm text-gold font-semibold">{k}</dt>
          <dd className="text-sand">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function LegalNoticePage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const n = d.legal.notice;
  return (
    <>
      <StandardHeader locale={locale} page="legal" />
      <section className="section">
        <div className="container-x [&>*]:max-w-4xl">
          <p className="text-sm text-muted">{d.legal.updated}</p>
          <p className="lead mt-4">{n.intro}</p>
          <CorporateTable locale={locale} withActivity className="mt-8" />
          <dl className="mt-4 card px-6 py-4 grid sm:grid-cols-[12rem_minmax(0,1fr)] gap-1 sm:gap-6">
            <dt className="text-sm text-gold font-semibold">{n.hosting}</dt>
            <dd className="text-sand">
              {HOSTING.name}, <span className="ltr">{HOSTING.address}</span>
            </dd>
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
  return (
    <>
      <StandardHeader locale={locale} page={page} />
      <section className="section">
        <div className="container-x prose-legal [&>*]:max-w-3xl">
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
