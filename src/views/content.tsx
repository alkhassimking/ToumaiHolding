import { Mail, MapPin, Phone } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import SocialLinks from "@/components/ui/SocialLinks";
import { CtaBand, pageCrumbs } from "./shared";
import { CONTACT, LEGAL } from "@/config/site";
import { news, openings } from "@/data/news";
import { type Locale, getDictionary, pageHref } from "@/i18n";

const mail = (subject: string) => `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`;

function Empty({ title, body, action }: { title: string; body: string; action: { label: string; href: string } }) {
  return (
    <div className="reveal panel p-10 sm:p-14 text-center max-w-3xl mx-auto">
      <svg viewBox="0 0 48 48" className="w-12 h-12 mx-auto text-gold" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
        <path d="M24 6 42 38H6Z" />
        <path d="M24 18 33 34H15Z" opacity=".55" />
      </svg>
      <h2 className="display-md text-ivory mt-6">{title}</h2>
      <p className="mt-3 text-sand max-w-xl mx-auto">{body}</p>
      <a href={action.href} className="btn btn-ghost mt-8">
        <Mail className="w-4 h-4" aria-hidden="true" /> {action.label}
      </a>
    </div>
  );
}

export function NewsPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const m = d.pages.news;
  const { crumbs, script } = pageCrumbs(locale, "news");
  const items = [...news].sort((a, b) => b.date.localeCompare(a.date));
  const fmt = new Intl.DateTimeFormat(locale === "ar" ? "ar-TD" : locale, { dateStyle: "long" });
  return (
    <>
      {script}
      <PageHeader crumbs={crumbs} kicker={m.kicker} heading={m.heading} lead={m.lead} />
      <section className="section">
        <div className="container-x">
          {items.length === 0 ? (
            <Empty title={d.news.emptyTitle} body={d.news.emptyBody} action={{ label: d.news.press, href: mail(d.contact.inquiries[2].subject) }} />
          ) : (
            <ul className="grid md:grid-cols-2 gap-5">
              {items.map((n) => (
                <li key={n.slug} className="reveal panel p-8">
                  <time dateTime={n.date} className="text-sm text-gold">{fmt.format(new Date(n.date))}</time>
                  <h2 className="display-md text-ivory mt-2">{n.title[locale]}</h2>
                  <p className="mt-3 text-sand">{n.summary[locale]}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}

export function CareersPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const m = d.pages.careers;
  const c = d.careers;
  const { crumbs, script } = pageCrumbs(locale, "careers");
  return (
    <>
      {script}
      <PageHeader crumbs={crumbs} kicker={m.kicker} heading={m.heading} lead={m.lead} />
      <section className="section" aria-labelledby="why">
        <div className="container-x">
          <SectionHeading title={c.whyTitle} id="why" />
          <ul className="grid md:grid-cols-3 gap-4">
            {c.why.map((w) => (
              <li key={w.title} className="reveal panel p-8">
                <h3 className="display-md text-ivory">{w.title}</h3>
                <p className="mt-3 text-sand">{w.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section border-t border-gold/10" aria-labelledby="openings">
        <div className="container-x">
          <SectionHeading title={c.openingsTitle} id="openings" />
          {openings.length === 0 ? (
            <Empty title={c.emptyTitle} body={c.emptyBody} action={{ label: c.spontaneous, href: mail(c.spontaneous) }} />
          ) : (
            <ul className="space-y-3">
              {openings.map((o) => (
                <li key={o.id} className="panel p-6 flex flex-wrap justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl text-ivory">{o.title[locale]}</h3>
                    <p className="text-sm text-muted mt-1">{o.company} · {o.location}</p>
                    <p className="text-sand mt-3">{o.summary[locale]}</p>
                  </div>
                  <a href={mail(o.title[locale])} className="btn btn-ghost self-center">{d.ui.contactUs}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <CtaBand locale={locale} title={d.home.academyTitle} body={d.home.academyBody} primary={{ label: d.nav.pages.academy, href: pageHref(locale, "academy") }} />
    </>
  );
}

export function ContactPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const m = d.pages.contact;
  const c = d.contact;
  const { crumbs, script } = pageCrumbs(locale, "contact");
  return (
    <>
      {script}
      <PageHeader crumbs={crumbs} kicker={m.kicker} heading={m.heading} lead={m.lead} />
      <section className="section">
        <div className="container-x grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 items-start">
          <div className="reveal panel p-8 sm:p-10">
            <h2 className="display-md text-ivory">{c.officeTitle}</h2>
            <address className="not-italic mt-6 space-y-5">
              <p className="flex gap-4">
                <MapPin className="w-5 h-5 text-gold mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  <span className="block text-ivory font-semibold">{LEGAL.name}</span>
                  <span className="block text-sand mt-1" lang="fr">{LEGAL.address.full}</span>
                </span>
              </p>
              <p className="flex gap-4 items-center">
                <Mail className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
                <a href={`mailto:${CONTACT.email}`} className="text-gold-light hover:text-white ltr text-lg">{CONTACT.email}</a>
              </p>
              {CONTACT.phones.map((p) => (
                <p key={p.href} className="flex gap-4 items-center">
                  <Phone className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
                  <a href={p.href} className="text-ivory hover:text-gold-light ltr">{p.display}</a>
                </p>
              ))}
            </address>
            <div className="hairline my-8" />
            <SocialLinks label={d.footer.social} newTab={d.ui.externalLink} />
          </div>
          <div>
            <h2 className="display-md text-ivory mb-6 reveal">{c.inquiriesTitle}</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {c.inquiries.map((q) => (
                <li key={q.title} className="reveal">
                  <a href={mail(q.subject)} className="panel panel-hover p-6 flex flex-col h-full">
                    <span className="font-semibold text-ivory">{q.title}</span>
                    <span className="mt-1.5 text-sm text-sand flex-1">{q.body}</span>
                    <span className="mt-4 text-sm text-gold-light inline-flex items-center gap-2">
                      <Mail className="w-4 h-4" aria-hidden="true" /> <span className="ltr">{CONTACT.email}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted">{c.note}</p>
          </div>
        </div>
      </section>
    </>
  );
}
