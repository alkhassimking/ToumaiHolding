"use client";

import { usePathname } from "next/navigation";
import { useTranslation } from "@/contexts/LanguageProvider";
import { locales, localeNames, localeLabels, localePath, stripLocale } from "@/i18n";

/** Links to the current page in each language. Never redirects automatically. */
export default function LanguageSelector() {
  const { locale, t } = useTranslation();
  const pathname = usePathname() || "/";
  const basePath = stripLocale(pathname);

  return (
    <nav
      className="flex items-center gap-0.5 rounded-full p-1 border border-gold/15 bg-black/40 backdrop-blur-md"
      aria-label={t.ui.languageSelector}
    >
      {locales.map((loc) => (
        <a
          key={loc}
          href={localePath(loc, basePath)}
          hrefLang={loc}
          lang={loc}
          title={localeLabels[loc]}
          className={`px-2.5 py-1.5 text-[11px] font-semibold rounded-full transition-all duration-300 tracking-wide ${
            locale === loc
              ? "bg-gold/20 text-gold shadow-[0_0_12px_rgba(212,175,55,0.15)]"
              : "text-silver/70 hover:text-gold"
          }`}
          aria-current={locale === loc ? "true" : undefined}
        >
          {localeNames[loc]}
        </a>
      ))}
    </nav>
  );
}
