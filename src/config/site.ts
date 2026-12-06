/**
 * Central site configuration: single source of truth for the domain,
 * brand, legal identity, contact details and social links.
 * Legal data: management briefs of 05/12/2026 and 06/12/2026.
 */

export const SITE_URL = "https://toumai.td";

export const BRAND = {
  /** Public brand: always "TOUMAI" in public-facing content. */
  name: "TOUMAI",
  nameAr: "توماي",
  /** Former public name, kept only as a search alias (JSON-LD alternateName). */
  group: "Toumai Holding",
  groupAr: "توماي القابضة",
  previousDomain: "toumaiholding.com",
} as const;

export const LEGAL = {
  /** Legal company name: use wherever formal corporate identification is required. */
  name: "TOUMAI HOLDING CAPITAL",
  /** Legal form, from the RCCM extract (société anonyme pluripersonnelle). */
  form: { fr: "Société anonyme (SA)", en: "Public limited company (SA)", ar: "شركة مساهمة (SA)" },
  rccm: "TD-NDJ-01-2026-B14-00066",
  nif: "9070154M",
  address: {
    full: "Rue 2ème Voie de Contournement, Diguel, 2ème Carré du 8ème Arrondissement, 270108, N’Djamena, Tchad",
    street: "Rue 2ème Voie de Contournement, Diguel, 2ème Carré du 8ème Arrondissement",
    postalCode: "270108",
    locality: "N’Djamena",
    country: "TD",
  },
  /**
   * Registered corporate purpose: original official wording (RCCM).
   * Shown verbatim in the legal section; professional translations of it
   * live in the content dictionaries (`activity.statement`).
   */
  registeredActivity:
    "Gestion et participations des investissements, prise, acquisition, détention, gestion et administration de participations dans des sociétés et entreprises, notamment.",
} as const;

export const CONTACT = {
  email: "contact@toumai.td",
  phones: [
    { display: "+235 90 90 76 57", href: "tel:+23590907657" },
    { display: "+235 60 90 76 57", href: "tel:+23560907657" },
  ],
} as const;

export const HOSTING = {
  name: "Cloudflare, Inc. (Cloudflare Pages)",
  address: "101 Townsend St, San Francisco, CA 94107, USA",
} as const;

/** Official social media destinations (as published on the previous site). */
export const SOCIAL_LINKS = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/toumai-holding/" },
  { id: "x", label: "X", href: "https://x.com/toumaiholding" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/share/1CjbbdRL95/?mibextid=wwXIfr" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/toumaiholding/" },
] as const;

export const ASSETS = {
  /** Transparent official logo (white & gold), for dark backgrounds. */
  logo: "/brand/toumai-symbol.webp",
  logoPng: "/brand/toumai-symbol.png",
  /** Open Graph image per language: /brand/og-{locale}.jpg */
  version: "20261206b",
} as const;

export const THEME_COLOR = "#0a1526";
