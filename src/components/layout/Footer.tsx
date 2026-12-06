import { Mail, MapPin, Phone } from "lucide-react";
import Brand from "@/components/ui/Brand";
import SocialLinks from "@/components/ui/SocialLinks";
import { CONTACT, LEGAL } from "@/config/site";
import { FOOTER_COLUMNS } from "@/config/navigation";
import { listedVentures } from "@/data/ventures";
import { type Locale, type PageKey, getDictionary, pageHref, localePath } from "@/i18n";

const LEGAL_PAGES: PageKey[] = ["legal", "privacy", "terms", "cookies"];

/** The single corporate footer, rendered once by SiteShell. */
export default function Footer({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const year = new Date().getFullYear();
  const heading = "eyebrow mb-4";
  const tone = "text-sand hover:text-gold-light transition-colors text-[0.94rem] leading-snug";
  const link = `inline-block py-1 ${tone}`;
  const icon = "w-4 h-4 text-gold shrink-0";

  return (
    <footer className="section-alt border-t border-line">
      <div className="container-x pt-16 pb-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] pb-12 border-b border-line">
          <div>
            <a href={pageHref(locale, "home")} aria-label={d.nav.home} className="inline-block">
              <Brand size={38} />
            </a>
            <p className="mt-5 text-sand max-w-md leading-relaxed">{d.footer.tagline}</p>
          </div>
          <div className="lg:justify-self-end">
            <p className={heading}>{d.footer.social}</p>
            <SocialLinks label={d.footer.social} newTab={d.ui.externalLink} />
          </div>
        </div>

        <div className="grid gap-x-8 gap-y-10 pt-12 grid-cols-2 md:grid-cols-3 lg:grid-cols-[repeat(5,minmax(0,1fr))_minmax(0,1.6fr)]">
          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.id} aria-label={d.footer.cols[col.id]}>
              <h2 className={heading}>{d.footer.cols[col.id]}</h2>
              <ul className="space-y-1">
                {col.items.map((it) => (
                  <li key={it.id}>
                    <a href={pageHref(locale, it.page, it.hash)} className={link}>
                      {d.nav.items[it.id]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <nav aria-label={d.footer.cols.companies}>
            <h2 className={heading}>{d.footer.cols.companies}</h2>
            <ul className="space-y-1">
              {listedVentures.map((v) => (
                <li key={v.id}>
                  <a href={localePath(locale, `/group/${v.slug}/`)} className={link} dir="ltr">
                    {v.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={d.footer.cols.legal}>
            <h2 className={heading}>{d.footer.cols.legal}</h2>
            <ul className="space-y-1">
              {LEGAL_PAGES.map((k) => (
                <li key={k}>
                  <a href={pageHref(locale, k)} className={link}>
                    {d.nav.pages[k]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <h2 className={heading}>{d.footer.cols.contact}</h2>
            <address className="not-italic space-y-3.5 text-[0.94rem]">
              <p className="flex gap-3 text-sand leading-snug">
                <MapPin className={`${icon} mt-0.5`} strokeWidth={1.75} aria-hidden="true" />
                <span lang="fr">{LEGAL.address.full}</span>
              </p>
              <p>
                <a href={`mailto:${CONTACT.email}`} className={`flex gap-3 items-center py-1 ${tone}`}>
                  <Mail className={icon} strokeWidth={1.75} aria-hidden="true" />
                  <span className="ltr">{CONTACT.email}</span>
                </a>
              </p>
              {CONTACT.phones.map((ph) => (
                <p key={ph.href}>
                  <a href={ph.href} className={`flex gap-3 items-center py-1 ${tone}`}>
                    <Phone className={icon} strokeWidth={1.75} aria-hidden="true" />
                    <span className="ltr">{ph.display}</span>
                  </a>
                </p>
              ))}
              <p>
                <a href={pageHref(locale, "contact")} className="inline-block py-1 text-gold-light hover:text-white font-semibold">
                  {d.nav.items.contactUs}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-line flex flex-col md:flex-row md:items-center gap-x-8 gap-y-2 justify-between text-sm text-muted">
          <p>
            © {year} {LEGAL.name}. {d.footer.rights}
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-1">
            <span className="sr-only">{d.footer.legalId}: </span>
            <span>
              RCCM <span className="ltr text-sand">{LEGAL.rccm}</span>
            </span>
            <span>
              NIF <span className="ltr text-sand">{LEGAL.nif}</span>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
