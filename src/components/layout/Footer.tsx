import { Mail, MapPin, Phone } from "lucide-react";
import Brand from "@/components/ui/Brand";
import SocialLinks from "@/components/ui/SocialLinks";
import { CONTACT, LEGAL, BRAND } from "@/config/site";
import { listedVentures } from "@/data/ventures";
import { type Locale, type PageKey, getDictionary, pageHref, localePath, fill } from "@/i18n";

const GROUP: PageKey[] = ["about", "group", "industries", "ecosystem", "innovation", "investment", "partnerships", "academy", "news", "careers"];
const LEGAL_PAGES: PageKey[] = ["legal", "privacy", "terms", "cookies"];

export default function Footer({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const year = new Date().getFullYear();
  const heading = "text-gold text-xs font-semibold tracking-[0.18em] uppercase mb-5 rtl:tracking-normal rtl:text-sm";
  const link = "text-sand hover:text-gold-light transition-colors text-[0.95rem]";

  return (
    <footer className="relative border-t border-gold/10 bg-night-2">
      <div className="sahel-band" aria-hidden="true" />
      <div className="container-x py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_repeat(3,minmax(0,2fr))_minmax(0,3fr)]">
          <div>
            <a href={pageHref(locale, "home")} aria-label={d.nav.home}>
              <Brand size={40} />
            </a>
            <p className="mt-6 text-sand max-w-xs leading-relaxed">{d.footer.tagline}</p>
            <div className="mt-6">
              <SocialLinks label={d.footer.social} newTab={d.ui.externalLink} />
            </div>
          </div>

          <nav aria-label={d.footer.groupCol}>
            <h2 className={heading}>{d.footer.groupCol}</h2>
            <ul className="space-y-2.5">
              {GROUP.map((k) => (
                <li key={k}>
                  <a href={pageHref(locale, k)} className={link}>{d.nav.pages[k]}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={d.footer.companiesCol}>
            <h2 className={heading}>{d.footer.companiesCol}</h2>
            <ul className="space-y-2.5">
              {listedVentures.map((v) => (
                <li key={v.id}>
                  <a href={localePath(locale, `/group/${v.slug}/`)} className={link} dir="ltr">{v.name}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={d.footer.legalCol}>
            <h2 className={heading}>{d.footer.legalCol}</h2>
            <ul className="space-y-2.5">
              {LEGAL_PAGES.map((k) => (
                <li key={k}>
                  <a href={pageHref(locale, k)} className={link}>{d.nav.pages[k]}</a>
                </li>
              ))}
              <li>
                <a href={pageHref(locale, "contact")} className={link}>{d.nav.pages.contact}</a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className={heading}>{d.footer.contactCol}</h2>
            <address className="not-italic space-y-4 text-[0.95rem]">
              <p className="flex gap-3 text-sand">
                <MapPin className="w-4 h-4 text-gold mt-1 shrink-0" aria-hidden="true" />
                <span>
                  <span className="block text-ivory font-semibold">{LEGAL.name}</span>
                  <span lang="fr">{LEGAL.address.full}</span>
                </span>
              </p>
              <p>
                <a href={`mailto:${CONTACT.email}`} className={`flex gap-3 items-center ${link}`}>
                  <Mail className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                  <span className="ltr">{CONTACT.email}</span>
                </a>
              </p>
              {CONTACT.phones.map((ph) => (
                <p key={ph.href}>
                  <a href={ph.href} className={`flex gap-3 items-center ${link}`}>
                    <Phone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                    <span className="ltr">{ph.display}</span>
                  </a>
                </p>
              ))}
            </address>
          </div>
        </div>

        <div className="hairline mt-14 mb-7" />
        <div className="flex flex-col md:flex-row gap-3 justify-between text-sm text-muted">
          <p>
            © {year} {BRAND.name} — {LEGAL.name}. {d.footer.rights}
          </p>
          <p className="ltr">{fill(d.footer.registration, { rccm: LEGAL.rccm, nif: LEGAL.nif })}</p>
        </div>
      </div>
    </footer>
  );
}
