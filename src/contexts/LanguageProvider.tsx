"use client";

import { createContext, useContext, type ReactNode } from "react";
import { type Locale, type Translations, translations, getDir } from "@/i18n";

interface LanguageContextType {
  locale: Locale;
  t: Translations;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType | null>(null);

/**
 * The language comes from the URL (/, /ar, /en) and is rendered on the
 * server, so every language is indexable. Switching language is a link to
 * the same page in another language (see LanguageSelector).
 */
export function LanguageProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <LanguageContext.Provider value={{ locale, t: translations[locale], dir: getDir(locale) }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useTranslation must be used within LanguageProvider");
  return context;
}
