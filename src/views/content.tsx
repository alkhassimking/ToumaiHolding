import { Mail, MapPin, Phone } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import SocialLinks from "@/components/ui/SocialLinks";
import TextLink from "@/components/ui/TextLink";
import { CtaBand, StandardHeader, mailto } from "./shared";
import { CONTACT, LEGAL } from "@/config/site";
import { news, openings } from "@/data/news";
import { type Locale, getDictionary, pageHref } from "@/i18n";

function Empty({ title, body, action }: { title: string; body: string; action: { label: string; href: string } }) {
  return (
    <div className="card p-8 sm:p-12 max-w-3xl">
      <h2 className="display-md">{title}</h2>
      <p className="mt-3 text-sand max-w-xl">{body}</p>
      <a href={action.href} className="btn btn-secondary mt-7">
        <Mail className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
        {action.label}
      </a>
    </div>
  );
}

export function NewsPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const items = [...news].sort((a, b) => b.date.localeCompare(a.date));
  const fmt = new Intl.DateTimeFormat(locale === "ar" ? "ar-TD" : locale, { dateStyle: "long" });
  return (
    <>
      <StandardHeader locale={locale} page="news" />
      <section className="section">
        <div className="container-x">
          {items.length === 0 ? (
            <Empty title={d.news.emptyTitle} body={d.news.emptyBody} action={{ label: d.news.press, href: mailto(d.contact.inquiries[2].subject) }} />
          ) : (
            <ul className="grid md:grid-cols-2 gap-4">
              {items.map((n) => (
                <li key={n.slug} className="card p-7">
                  <time dateTime={n.date} className="text-sm text-gold">
                    {fmt.format(new Date(n.date))}
                  </time>
                  <h2 className="display-md mt-2">{n.title[locale]}</h2>
                  <p className="mt-3 text-sand">{n.summary[locale]}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <CtaBand alt locale={locale} title={d.nav.items.careers} body={d.home.careersBody} primary={{ label: d.nav.items.careers, href: pageHref(locale, "careers") }} secondary={{ label: d.ui.contactUs, href: pageHref(locale, "contact") }} />
    </>
  );
}

export function CareersPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const c = d.careers;
  return (
    <>
      <StandardHeader locale={locale} page="careers" />
      <section className="section" aria-labelledby="why">
        <div className="container-x">
          <SectionHeading title={c.whyTitle} id="why" />
          <ul className="grid md:grid-cols-3 gap-4">
            {c.why.map((w) => (
              <li key={w.title} className="card p-7">
                <h3 className="display-md">{w.title}</h3>
                <p className="mt-2 text-sand">{w.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="openings">
        <div className="container-x">
          <SectionHeading title={c.openingsTitle} id="openings" />
          {openings.length === 0 ? (
            <Empty title={c.emptyTitle} body={c.emptyBody} action={{ label: c.spontaneous, href: mailto(c.spontaneous) }} />
          ) : (
            <ul className="space-y-3">
              {openings.map((o) => (
                <li key={o.id} className="card p-6 flex flex-wrap justify-between gap-4">
                  <div>
                    <h3 className="display-md">{o.title[locale]}</h3>
                    <p className="text-sm text-muted mt-1">
                      {o.company}, {o.location}
                    </p>
                    <p className="text-sand mt-3">{o.summary[locale]}</p>
                  </div>
                  <a href={mailto(o.title[locale])} className="btn btn-secondary self-center">
                    {d.ui.contactUs}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <CtaBand locale={locale} title={d.nav.items.academy} body={d.home.academyBody} primary={{ label: d.nav.items.academy, href: pageHref(locale, "academy") }} />
    </>
  );
}

export function ContactPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const c = d.contact;
  return (
    <>
      <StandardHeader locale={locale} page="contact" />
      <section className="section">
        <div className="container-x grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 items-start">
          <div className="card p-7 sm:p-9">
            <h2 className="display-md">{c.officeTitle}</h2>
            <address className="not-italic mt-6 space-y-5">
              <p className="flex gap-4">
                <MapPin className="w-5 h-5 text-gold mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>
                  <span className="block text-ivory font-semibold">{LEGAL.name}</span>
                  <span className="block text-sand mt-1" lang="fr">
                    {LEGAL.address.full}
                  </span>
                </span>
              </p>
              <p className="flex gap-4 items-center">
                <Mail className="w-5 h-5 text-gold shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <a href={`mailto:${CONTACT.email}`} className="text-gold-light hover:text-white ltr text-lg">
                  {CONTACT.email}
                </a>
              </p>
              {CONTACT.phones.map((p) => (
                <p key={p.href} className="flex gap-4 items-center">
                  <Phone className="w-5 h-5 text-gold shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <a href={p.href} className="text-ivory hover:text-gold-light ltr">
                    {p.display}
                  </a>
                </p>
              ))}
            </address>
            <div className="mt-7 pt-6 border-t border-line">
              <p className="eyebrow mb-3">{d.footer.social}</p>
              <SocialLinks label={d.footer.social} newTab={d.ui.externalLink} />
            </div>
            <div className="mt-7 pt-6 border-t border-line">
              <TextLink href={pageHref(locale, "governance", "corporate-information")} className="text-sm">
                {d.nav.items.corporateInfo}
              </TextLink>
            </div>
          </div>
          <div>
            <h2 className="display-md mb-6">{c.inquiriesTitle}</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {c.inquiries.map((q) => (
                <li key={q.title}>
                  <a href={mailto(q.subject)} className="group card card-link p-6 flex flex-col h-full">
                    <span className="font-semibold text-ivory group-hover:text-gold-light transition-colors">{q.title}</span>
                    <span className="mt-1.5 text-sm text-sand flex-1">{q.body}</span>
                    <span className="mt-4 text-sm text-gold-light inline-flex items-center gap-2">
                      <Mail className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      <span className="ltr">{CONTACT.email}</span>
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
