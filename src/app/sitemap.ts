import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { locales, localeUrl, defaultLocale, PAGE_PATHS } from "@/i18n";
import { listedVentures } from "@/data/ventures";

export const dynamic = "force-static";

const paths = [...Object.values(PAGE_PATHS), ...listedVentures.map((v) => `/group/${v.slug}/`)];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: localeUrl(locale, path),
      lastModified,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : path.startsWith("/group") ? 0.8 : ["/legal/", "/privacy/", "/terms/", "/cookies/"].includes(path) ? 0.3 : 0.7,
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((l) => [l, localeUrl(l, path)])),
          "x-default": path === "/" ? `${SITE_URL}/` : localeUrl(defaultLocale, path),
        },
      },
    }))
  );
}
