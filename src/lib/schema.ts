import { SITE_URL, BRAND, LEGAL, CONTACT, SOCIAL_LINKS, ASSETS } from "@/config/site";
import { listedVentures, activeUrl } from "@/data/ventures";
import { type Locale, localeUrl, translations } from "@/i18n";

const ORG_ID = `${SITE_URL}/#organization`;
const LOGO_URL = `${SITE_URL}${ASSETS.logo}`;

/** Organization + WebSite graph, rendered on every page. */
export function siteJsonLd(locale: Locale) {
  const t = translations[locale];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: BRAND.name,
        legalName: LEGAL.name,
        alternateName: [BRAND.nameAr, BRAND.group, BRAND.groupAr],
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: LOGO_URL, width: 512, height: 512 },
        description: t.meta.description,
        taxID: LEGAL.nif,
        identifier: [{ "@type": "PropertyValue", propertyID: "RCCM", value: LEGAL.rccm }],
        address: {
          "@type": "PostalAddress",
          streetAddress: LEGAL.address.street,
          addressLocality: LEGAL.address.locality,
          addressCountry: LEGAL.address.country,
        },
        email: CONTACT.email,
        telephone: CONTACT.phones.map((p) => p.href.replace("tel:", "")),
        sameAs: SOCIAL_LINKS.map((s) => s.href),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          email: CONTACT.email,
          availableLanguage: ["French", "Arabic", "English"],
        },
        subOrganization: listedVentures.map((v) => ({
          "@type": "Organization",
          name: v.name,
          description: v.summary[locale],
          url: activeUrl(v) ?? localeUrl(locale, `/ventures/${v.slug}/`),
        })),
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

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** Serializes JSON-LD safely for inline <script> tags. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
