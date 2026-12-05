import type { Locale } from "@/i18n/types";

/**
 * Official news & announcements. Add an entry here to publish it on
 * /{locale}/news/. Only publish announcements approved by management.
 */
export interface NewsItem {
  slug: string;
  /** ISO date, e.g. "2026-12-15" */
  date: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
}

export const news: NewsItem[] = [];

/** Open positions. Add an entry here to list it on /{locale}/careers/. */
export interface Opening {
  id: string;
  company: string;
  location: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
}

export const openings: Opening[] = [];
