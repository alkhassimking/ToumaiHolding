import type { MetadataRoute } from "next";
import { locales, localeUrl, defaultLocale } from "@/i18n";
import { listedVentures } from "@/data/ventures";

export const dynamic = "force-static";

const pages = ["/", "/ventures/", ...listedVentures.map((v) => `/ventures/${v.slug}/`), "/legal/", "/privacy/", "/terms/", "/cookies/"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.flatMap((path) =>
    locales.map((locale) => ({
      url: localeUrl(locale, path),
      lastModified,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? (locale === defaultLocale ? 1 : 0.9) : path.startsWith("/ventures") ? 0.8 : 0.4,
      alternates: {
        languages: Object.fromEntries([
          ...locales.map((l) => [l, localeUrl(l, path)]),
          ["x-default", localeUrl(defaultLocale, path)],
        ]),
      },
    }))
  );
}
