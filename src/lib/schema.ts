import { SITE_URL, BRAND, LEGAL, CONTACT, SOCIAL_LINKS, ASSETS } from "@/config/site";
import { listedVentures, activeUrl, type Venture } from "@/data/ventures";
import { type Locale, localeUrl, getDictionary } from "@/i18n";

export const ORG_ID = `${SITE_URL}/#organization`;

/** Organization + WebSite graph, on every page. */
export function siteJsonLd(locale: Locale) {
  const d = getDictionary(locale);
  const subsidiaries = listedVentures.filter((v) => v.relationship === "subsidiary");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: BRAND.name,
        legalName: LEGAL.name,
        alternateName: [BRAND.nameAr, BRAND.group],
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}${ASSETS.logoPng}` },
        image: `${SITE_URL}/brand/og-${locale}.jpg`,
        description: d.meta.siteDescription,
        email: CONTACT.email,
        telephone: CONTACT.phones.map((p) => p.href.replace("tel:", "")),
        taxID: LEGAL.nif,
        identifier: [{ "@type": "PropertyValue", propertyID: "RCCM", value: LEGAL.rccm }],
        address: {
          "@type": "PostalAddress",
          streetAddress: LEGAL.address.street,
          postalCode: LEGAL.address.postalCode,
          addressLocality: LEGAL.address.locality,
          addressCountry: LEGAL.address.country,
        },
        knowsAbout: d.activity.statement,
        sameAs: SOCIAL_LINKS.map((s) => s.href),
        ...(subsidiaries.length
          ? { subOrganization: subsidiaries.map((v) => ({ "@type": "Organization", name: v.name, url: activeUrl(v) ?? localeUrl(locale, `/group/${v.slug}/`) })) }
          : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BRAND.name,
        inLanguage: ["fr", "ar", "en"],
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function ventureJsonLd(locale: Locale, v: Venture) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: v.name,
    description: v.summary[locale],
    url: activeUrl(v) ?? localeUrl(locale, `/group/${v.slug}/`),
    ...(v.logo ? { logo: `${SITE_URL}${v.logo}` } : {}),
    ...(v.relationship === "subsidiary" ? { parentOrganization: { "@id": ORG_ID } } : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: item.url })),
  };
}

/** Serializes JSON-LD safely for an inline <script>. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
