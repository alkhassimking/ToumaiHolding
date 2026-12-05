import type { Locale } from "@/i18n/types";

/**
 * Companies & Ventures registry.
 *
 * Add, remove, activate or update a venture by editing this list only —
 * the home ecosystem, the ventures page, venture pages, sitemap and
 * structured data are generated from it.
 *
 * Rules:
 * - `url`: official website. Leave `null` until the domain is officially
 *   confirmed; the card then shows without a link. Never guess a domain.
 * - `listed`: `false` keeps the venture in the registry without showing it
 *   anywhere on the site.
 * - `logo`: path under /public, or `null` to show a neutral monogram until
 *   the official logo is supplied.
 */

export type LocalizedText = Record<Locale, string>;

export interface Venture {
  id: string;
  /** URL segment: /ventures/<slug> */
  slug: string;
  name: string;
  logo: string | null;
  url: string | null;
  /**
   * Set to `false` when the official domain is confirmed but not online
   * yet: the domain is shown without a clickable link.
   */
  linkActive?: boolean;
  listed: boolean;
  order: number;
  sector: LocalizedText;
  summary: LocalizedText;
}

export const ventures: Venture[] = [
  {
    id: "toumaipay",
    slug: "toumaipay",
    name: "ToumaiPay",
    logo: "/logos/TPay.webp",
    url: "https://pay.toumai.td",
    listed: true,
    order: 1,
    sector: {
      fr: "Services financiers numériques",
      en: "Digital Financial Services",
      ar: "الخدمات المالية الرقمية",
    },
    summary: {
      fr: "Paiements numériques et services financiers pour les particuliers et les entreprises au Tchad.",
      en: "Digital payments and financial services for individuals and businesses in Chad.",
      ar: "مدفوعات رقمية وخدمات مالية للأفراد والشركات في تشاد.",
    },
  },
  {
    id: "toumaipost",
    slug: "toumaipost",
    name: "ToumaiPost",
    logo: "/logos/TPost.webp",
    url: "https://post.toumai.td",
    listed: true,
    order: 2,
    sector: {
      fr: "Adressage numérique et infrastructure postale",
      en: "Digital Addressing & Postal Infrastructure",
      ar: "العنونة الرقمية والبنية التحتية البريدية",
    },
    summary: {
      fr: "Système d’adressage numérique du Tchad : une adresse unique pour chaque bâtiment, commerce et institution.",
      en: "Chad’s digital addressing system: a unique address for every building, business and institution.",
      ar: "نظام العنونة الرقمية في تشاد: عنوان فريد لكل مبنى ومحل ومؤسسة.",
    },
  },
  {
    id: "toumaihost",
    slug: "toumaihost",
    name: "ToumaiHost",
    logo: "/logos/THost.webp",
    url: "https://host.toumai.td",
    // Confirmed domain, but no DNS record yet (checked 05/12/2026).
    linkActive: false,
    listed: true,
    order: 3,
    sector: {
      fr: "Cloud et hébergement",
      en: "Cloud & Hosting Services",
      ar: "الحوسبة السحابية والاستضافة",
    },
    summary: {
      fr: "Hébergement web, services cloud et infrastructure numérique.",
      en: "Web hosting, cloud services and digital infrastructure.",
      ar: "استضافة المواقع والخدمات السحابية والبنية التحتية الرقمية.",
    },
  },
  {
    id: "toumaigo",
    slug: "toumaigo",
    name: "ToumaiGo",
    logo: null,
    url: "https://go.toumai.td",
    listed: true,
    order: 4,
    sector: {
      fr: "Mobilité et services numériques",
      en: "Digital Mobility & Services",
      ar: "التنقل والخدمات الرقمية",
    },
    summary: {
      fr: "Services numériques de mobilité et du quotidien.",
      en: "Digital mobility and everyday services.",
      ar: "خدمات رقمية للتنقل والحياة اليومية.",
    },
  },
  {
    id: "toumai-academy",
    slug: "toumai-academy",
    name: "Toumai Academy",
    logo: "/logos/TAcademy.webp",
    url: null,
    listed: true,
    order: 5,
    sector: {
      fr: "Éducation et développement professionnel",
      en: "Education & Professional Development",
      ar: "التعليم والتطوير المهني",
    },
    summary: {
      fr: "Formation, intégration et développement des compétences au sein du groupe et au-delà.",
      en: "Training, onboarding and skills development across the group and beyond.",
      ar: "التدريب والاندماج وتنمية المهارات داخل المجموعة وخارجها.",
    },
  },
  {
    id: "toumai-tech",
    slug: "toumai-tech",
    name: "Toumai Tech",
    logo: null,
    url: null,
    listed: true,
    order: 6,
    sector: {
      fr: "Technologies et solutions numériques",
      en: "Technology & Digital Solutions",
      ar: "التكنولوجيا والحلول الرقمية",
    },
    summary: {
      fr: "Solutions technologiques et numériques pour les entreprises et les institutions.",
      en: "Technology and digital solutions for businesses and institutions.",
      ar: "حلول تقنية ورقمية للشركات والمؤسسات.",
    },
  },
  {
    id: "toumai-tronix",
    slug: "toumai-tronix",
    name: "Toumai Tronix",
    logo: "/logos/TTronix.webp",
    url: null,
    listed: true,
    order: 7,
    sector: {
      fr: "Électronique et distribution technologique",
      en: "Electronics & Technology Distribution",
      ar: "الإلكترونيات وتوزيع التكنولوجيا",
    },
    summary: {
      fr: "Distribution d’équipements électroniques et technologiques.",
      en: "Distribution of electronics and technology equipment.",
      ar: "توزيع الأجهزة الإلكترونية والمعدات التقنية.",
    },
  },
  {
    id: "tstore",
    slug: "tstore",
    name: "TStore",
    logo: "/logos/TStore.webp",
    url: null,
    listed: true,
    order: 8,
    sector: {
      fr: "Commerce numérique",
      en: "Digital Commerce",
      ar: "التجارة الرقمية",
    },
    summary: {
      fr: "Commerce en ligne et place de marché numérique.",
      en: "E-commerce and digital marketplace.",
      ar: "التجارة الإلكترونية والسوق الرقمي.",
    },
  },
  {
    id: "tami-ai",
    slug: "tami-ai",
    name: "Tami AI",
    logo: "/logos/TamiAI.webp",
    url: null,
    listed: true,
    order: 9,
    sector: {
      fr: "Intelligence artificielle",
      en: "Artificial Intelligence",
      ar: "الذكاء الاصطناعي",
    },
    summary: {
      fr: "Intelligence artificielle et automatisation.",
      en: "Artificial intelligence and automation.",
      ar: "الذكاء الاصطناعي والأتمتة.",
    },
  },

  // Kept in the registry, not shown in this release (decision of 05/12/2026).
  {
    id: "texpress",
    slug: "texpress",
    name: "TExpress",
    logo: "/logos/TExpress.webp",
    url: null,
    listed: false,
    order: 100,
    sector: { fr: "Logistique express", en: "Express Logistics", ar: "الخدمات اللوجستية السريعة" },
    summary: { fr: "Logistique express et livraison.", en: "Express logistics and delivery.", ar: "الخدمات اللوجستية السريعة والتوصيل." },
  },
  {
    id: "tmotors",
    slug: "tmotors",
    name: "TMotors",
    logo: "/logos/TMotors.webp",
    url: null,
    listed: false,
    order: 101,
    sector: { fr: "Automobile et transport", en: "Automotive & Transportation", ar: "السيارات والنقل" },
    summary: { fr: "Automobile et transport.", en: "Automotive and transportation.", ar: "السيارات والنقل." },
  },
  {
    id: "tventures",
    slug: "tventures",
    name: "TVentures",
    logo: "/logos/TVentures.webp",
    url: null,
    listed: false,
    order: 102,
    sector: { fr: "Investissement", en: "Investment", ar: "الاستثمار" },
    summary: {
      fr: "Investissement, capital-risque, partenariats stratégiques et développement.",
      en: "Investment, venture capital, strategic partnerships and business development.",
      ar: "الاستثمار ورأس المال الجريء والشراكات الاستراتيجية وتطوير الأعمال.",
    },
  },
];

/** Ventures shown on the site, in display order. */
export const listedVentures = ventures
  .filter((v) => v.listed)
  .sort((a, b) => a.order - b.order);

/** The venture's clickable website URL, or null. */
export function activeUrl(v: Venture) {
  return v.url && v.linkActive !== false ? v.url : null;
}

export function getVenture(slug: string) {
  return listedVentures.find((v) => v.slug === slug);
}
