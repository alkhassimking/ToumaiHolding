import type { MenuId, NavItemId, PageKey } from "@/i18n/types";

/**
 * Site navigation: one definition shared by the header (desktop and mobile)
 * and the footer. Every entry points to a real page or a real section anchor.
 */
export interface NavEntry {
  id: NavItemId;
  page: PageKey;
  /** Section anchor on the target page (must exist in the page). */
  hash?: string;
}

export const MENUS: { id: MenuId; items: NavEntry[] }[] = [
  {
    id: "group",
    items: [
      { id: "about", page: "about" },
      { id: "governance", page: "governance" },
      { id: "ecosystem", page: "ecosystem" },
      { id: "sectors", page: "industries" },
    ],
  },
  {
    id: "business",
    items: [
      { id: "approach", page: "investment" },
      { id: "companies", page: "group" },
      { id: "opportunities", page: "investment", hash: "opportunities" },
      { id: "partnerships", page: "partnerships" },
    ],
  },
  {
    id: "innovation",
    items: [
      { id: "technology", page: "innovation" },
      { id: "infrastructure", page: "innovation", hash: "infrastructure" },
      { id: "innovationApproach", page: "innovation", hash: "approach" },
      { id: "academy", page: "academy" },
    ],
  },
  {
    id: "media",
    items: [
      { id: "news", page: "news" },
      { id: "careers", page: "careers" },
    ],
  },
  {
    id: "contact",
    items: [
      { id: "contactUs", page: "contact" },
      { id: "corporateInfo", page: "governance", hash: "corporate-information" },
    ],
  },
];

/** Footer link columns (the Companies, Legal and Contact columns are built separately). */
export const FOOTER_COLUMNS: { id: "group" | "investments" | "innovation"; items: NavEntry[] }[] = [
  {
    id: "group",
    items: [
      { id: "about", page: "about" },
      { id: "governance", page: "governance" },
      { id: "ecosystem", page: "ecosystem" },
      { id: "sectors", page: "industries" },
      { id: "news", page: "news" },
      { id: "careers", page: "careers" },
    ],
  },
  {
    id: "investments",
    items: [
      { id: "approach", page: "investment" },
      { id: "companies", page: "group" },
      { id: "opportunities", page: "investment", hash: "opportunities" },
      { id: "partnerships", page: "partnerships" },
    ],
  },
  {
    id: "innovation",
    items: [
      { id: "technology", page: "innovation" },
      { id: "infrastructure", page: "innovation", hash: "infrastructure" },
      { id: "innovationApproach", page: "innovation", hash: "approach" },
      { id: "academy", page: "academy" },
    ],
  },
];
