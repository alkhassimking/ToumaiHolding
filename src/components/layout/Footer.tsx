"use client";

import Logo from "@/components/ui/Logo";
import SocialLinks from "@/components/ui/SocialLinks";
import { useTranslation } from "@/contexts/LanguageProvider";
import { localePath } from "@/i18n";
import { CONTACT, LEGAL, BRAND } from "@/config/site";
import { listedVentures } from "@/data/ventures";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const { t, locale } = useTranslation();
  const year = new Date().getFullYear();
  const home = localePath(locale, "/");

  const quickLinks = [
    { label: t.nav.about, href: `${home}#about` },
    { label: t.footer.ventures, href: localePath(locale, "/ventures/") },
    { label: t.nav.mission, href: `${home}#mission` },
    { label: t.nav.academy, href: `${home}#academy` },
    { label: t.nav.partnership, href: `${home}#partnership` },
  ];

  const legalLinks = [
    { label: t.footer.legalNotice, href: localePath(locale, "/legal/") },
    { label: t.footer.privacy, href: localePath(locale, "/privacy/") },
    { label: t.footer.terms, href: localePath(locale, "/terms/") },
    { label: t.footer.cookies, href: localePath(locale, "/cookies/") },
  ];

  const heading = "text-gold text-sm font-medium tracking-widest uppercase mb-5";
  const link = "text-silver text-sm hover:text-gold transition-colors";

  return (
    <footer className="bg-black-light border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-10">
          <div className="lg:col-span-1">
            <Logo size="sm" />
            <p className="mt-6 text-silver text-sm leading-relaxed">{t.footer.tagline}</p>
            <SocialLinks className="mt-6" />
          </div>

          <nav aria-label={t.footer.quickLinks}>
            <h2 className={heading}>{t.footer.quickLinks}</h2>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}><a href={l.href} className={link}>{l.label}</a></li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.footer.ventures}>
            <h2 className={heading}>{t.footer.ventures}</h2>
            <ul className="space-y-3">
              {listedVentures.map((v) => (
                <li key={v.id}>
                  <a href={localePath(locale, `/ventures/${v.slug}/`)} className={link}>{v.name}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.footer.legal}>
            <h2 className={heading}>{t.footer.legal}</h2>
            <ul className="space-y-3">
              {legalLinks.map((l) => (
                <li key={l.href}><a href={l.href} className={link}>{l.label}</a></li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={heading}>{t.footer.contact}</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-silver text-sm">
                <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  {t.footer.location}
                  <br />
                  {t.footer.country}
                </span>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className={`flex items-center gap-3 break-all ${link}`}>
                  <Mail className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                  {CONTACT.email}
                </a>
              </li>
              {CONTACT.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className={`flex items-center gap-3 ${link}`} dir="ltr">
                    <Phone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                    {p.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="line-gold w-full mt-10 sm:mt-12 mb-6 sm:mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-silver text-xs sm:text-sm text-center md:text-start">
          <p>
            &copy; {year} {BRAND.name} — {LEGAL.name}. {t.footer.rights}
          </p>
          <p className="text-xs tracking-wide" dir="ltr">
            RCCM {LEGAL.rccm} · NIF {LEGAL.nif}
          </p>
        </div>
      </div>
    </footer>
  );
}
