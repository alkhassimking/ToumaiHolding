/**
 * Central site configuration — the single source of truth for the domain,
 * brand, legal identity and contact details. Change values here only.
 */

export const SITE_URL = "https://toumai.td";

export const BRAND = {
  /** Primary public brand */
  name: "TOUMAI",
  nameAr: "توماي",
  /** Corporate group name */
  group: "Toumai Holding",
  groupAr: "توماي القابضة",
  /** Previous public identity, kept for the historical record */
  previousName: "Toumai Holding",
  previousDomain: "toumaiholding.com",
  tagline: "One Brand. One Ecosystem. One Digital Future.",
} as const;

/** Legal identity — taken from the RCCM extract and ANIE certificate. */
export const LEGAL = {
  name: "TOUMAI HOLDING CAPITAL SA",
  form: {
    fr: "Société anonyme pluripersonnelle",
    en: "Public limited company (société anonyme pluripersonnelle)",
    ar: "شركة مساهمة متعددة المساهمين",
  },
  capital: "10 000 000 FCFA",
  rccm: "TD-NDJ-01-2026-B14-00066",
  nif: "9070154M",
  address: {
    street: "Quartier Diguel",
    locality: "N'Djamena",
    country: "TD",
    countryName: { fr: "Tchad", en: "Chad", ar: "تشاد" },
  },
  representative: {
    name: "Alkhassim Mahamat Zene",
    title: { fr: "Administrateur", en: "Director (Administrateur)", ar: "المدير (Administrateur)" },
  },
} as const;

export const CONTACT = {
  email: "contact@toumai.td",
  phones: [
    { display: "+235 90 90 76 57", href: "tel:+23590907657" },
    { display: "+235 60 90 76 57", href: "tel:+23560907657" },
  ],
} as const;

/** Hosting provider, shown in the legal notice. */
export const HOSTING = {
  name: "Cloudflare, Inc. (Cloudflare Pages)",
  address: "101 Townsend St, San Francisco, CA 94107, USA",
  url: "https://www.cloudflare.com",
} as const;

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/toumai-holding/", icon: "Linkedin" },
  { label: "X", href: "https://twitter.com/toumaiholding", icon: "X" },
  { label: "Facebook", href: "https://www.facebook.com/share/1CjbbdRL95/?mibextid=wwXIfr", icon: "Facebook" },
  { label: "Instagram", href: "https://instagram.com/toumaiholding", icon: "Instagram" },
] as const;

export const ASSETS = {
  logo: "/logos/toumai-logo.webp",
  logoPng: "/logos/Toumai Holding.png",
  ogImage: "/og-image.png",
  version: "20261205",
} as const;

export const THEME_COLOR = "#d4af37";
