import type { Locale, ClusterId, Relationship, VentureStatus } from "@/i18n/types";

/**
 * Group registry: companies, brands and ventures of the TOUMAI ecosystem.
 *
 * Everything on the site is generated from this list: home, Our Group
 * directory, profile pages, industries, ecosystem map, mega menu, footer,
 * sitemap and structured data. See docs/VENTURES.md.
 *
 * Content rules (management brief, 05/12/2026):
 * - Never invent activities, partnerships, statistics or addresses.
 * - `url`: official domain only once confirmed; otherwise null.
 * - `relationship`: keep "ecosystem" until the legal relationship with
 *   TOUMAI HOLDING CAPITAL (subsidiary, equity participation, brand or
 *   project) is formally confirmed.
 */

export type L10n = Record<Locale, string>;
export type L10nList = Record<Locale, string[]>;

export interface Venture {
  id: string;
  slug: string;
  name: string;
  /** Transparent logo under /public, or null → neutral monogram. */
  logo: string | null;
  url: string | null;
  /** false: domain confirmed but not online yet (shown without link). */
  linkActive?: boolean;
  /**
   * Operational status, only when verified (live site or management
   * confirmation). Omit when unknown: no status is shown.
   */
  status?: VentureStatus;
  listed: boolean;
  order: number;
  cluster: ClusterId;
  relationship: Relationship;
  sector: L10n;
  summary: L10n;
  mission: L10n;
  focus: L10nList;
}

export const ventures: Venture[] = [
  {
    id: "toumaipay",
    slug: "toumaipay",
    name: "ToumaiPay",
    logo: "/logos/TPay.webp",
    url: "https://pay.toumai.td",
    // pay.toumai.td: pre-launch page with waitlist, "coming soon" (checked 06/12/2026).
    status: "development",
    listed: true,
    order: 1,
    cluster: "finance",
    relationship: "ecosystem",
    sector: { fr: "Services financiers numériques", en: "Digital Financial Services", ar: "الخدمات المالية الرقمية" },
    summary: {
      fr: "Paiements numériques et services financiers pour les particuliers et les entreprises au Tchad.",
      en: "Digital payments and financial services for individuals and businesses in Chad.",
      ar: "مدفوعات رقمية وخدمات مالية للأفراد والشركات في تشاد.",
    },
    mission: {
      fr: "Rendre les paiements numériques simples, sûrs et accessibles aux particuliers comme aux entreprises.",
      en: "Make digital payments simple, secure and accessible for individuals and businesses alike.",
      ar: "جعل المدفوعات الرقمية بسيطة وآمنة ومتاحة للأفراد والشركات على حد سواء.",
    },
    // Source: pay.toumai.td (service announced as "coming soon", checked 05/12/2026)
    focus: {
      fr: ["Portefeuille numérique en francs CFA", "Transferts instantanés", "Cartes numériques et physiques", "Outils de paiement pour particuliers et entreprises"],
      en: ["Digital wallet in CFA francs (XAF)", "Instant transfers", "Digital and physical cards", "Payment tools for individuals and businesses"],
      ar: ["محفظة رقمية بالفرنك الأفريقي", "تحويلات فورية", "بطاقات رقمية ومادية", "أدوات دفع للأفراد والشركات"],
    },
  },
  {
    id: "toumaipost",
    slug: "toumaipost",
    name: "ToumaiPost",
    logo: "/logos/TPost.webp",
    url: "https://post.toumai.td",
    // post.toumai.td: live public addressing service (checked 06/12/2026).
    status: "operating",
    listed: true,
    order: 2,
    cluster: "infrastructure",
    relationship: "ecosystem",
    sector: { fr: "Adressage numérique et infrastructure postale", en: "Digital Addressing & Postal Infrastructure", ar: "العنونة الرقمية والبنية التحتية البريدية" },
    summary: {
      fr: "Le système d’adressage numérique du Tchad : une adresse numérique unique pour chaque maison, commerce, institution et bâtiment.",
      en: "Chad’s digital addressing system: a unique digital address for every home, business, institution and building.",
      ar: "نظام العنونة الرقمية في تشاد: عنوان رقمي فريد لكل منزل ومحل ومؤسسة ومبنى.",
    },
    mission: {
      fr: "Permettre de rechercher, enregistrer et gérer les adresses partout au Tchad.",
      en: "Make it possible to search, register and manage addresses everywhere in Chad.",
      ar: "إتاحة البحث عن العناوين وتسجيلها وإدارتها في كل أنحاء تشاد.",
    },
    // Source: post.toumai.td (checked 05/12/2026)
    focus: {
      fr: ["Recherche d’adresses et carte", "Enregistrement des bâtiments", "Adresse numérique et demande d’attestation", "Programme contributeur de cartographie"],
      en: ["Address search and map", "Building registration", "Digital address and certificate requests", "Mapping contributor programme"],
      ar: ["البحث عن العناوين والخريطة", "تسجيل المباني", "العنوان الرقمي وطلب الشهادة", "برنامج المساهمين في رسم الخرائط"],
    },
  },
  {
    id: "toumaihost",
    slug: "toumaihost",
    name: "ToumaiHost",
    logo: "/logos/THost.webp",
    url: "https://host.toumai.td",
    // Confirmed domain, no DNS record yet (checked 05/12/2026).
    linkActive: false,
    listed: true,
    order: 3,
    cluster: "infrastructure",
    relationship: "ecosystem",
    sector: { fr: "Cloud et hébergement", en: "Cloud & Hosting Services", ar: "الحوسبة السحابية والاستضافة" },
    summary: {
      fr: "Hébergement web, services cloud et infrastructure numérique.",
      en: "Web hosting, cloud services and digital infrastructure.",
      ar: "استضافة المواقع والخدمات السحابية والبنية التحتية الرقمية.",
    },
    mission: {
      fr: "Offrir une infrastructure d’hébergement et de cloud fiable aux organisations.",
      en: "Provide organisations with reliable hosting and cloud infrastructure.",
      ar: "توفير بنية استضافة وحوسبة سحابية موثوقة للمؤسسات.",
    },
    focus: {
      fr: ["Hébergement web", "Services cloud", "Infrastructure numérique"],
      en: ["Web hosting", "Cloud services", "Digital infrastructure"],
      ar: ["استضافة المواقع", "الخدمات السحابية", "البنية التحتية الرقمية"],
    },
  },
  {
    id: "toumaigo",
    slug: "toumaigo",
    name: "ToumaiGo",
    logo: null,
    url: "https://go.toumai.td",
    // go.toumai.td now serves a working web app (checked 06/12/2026); launch
    // status not confirmed by management, so no status is shown.
    listed: true,
    order: 4,
    cluster: "mobility",
    relationship: "ecosystem",
    sector: { fr: "Mobilité et services numériques", en: "Digital Mobility & Services", ar: "التنقل والخدمات الرقمية" },
    summary: {
      fr: "Services numériques de mobilité et du quotidien.",
      en: "Digital mobility and everyday services.",
      ar: "خدمات رقمية للتنقل والحياة اليومية.",
    },
    mission: {
      fr: "Faciliter les déplacements et les services du quotidien grâce au numérique.",
      en: "Make getting around and everyday services easier through digital technology.",
      ar: "تيسير التنقل وخدمات الحياة اليومية بفضل التقنيات الرقمية.",
    },
    focus: {
      fr: ["Mobilité numérique", "Services du quotidien"],
      en: ["Digital mobility", "Everyday services"],
      ar: ["التنقل الرقمي", "خدمات الحياة اليومية"],
    },
  },
  {
    id: "toumai-express",
    slug: "toumai-express",
    name: "Toumai Express",
    logo: "/logos/TExpress.webp",
    url: null,
    listed: true,
    order: 5,
    cluster: "mobility",
    relationship: "ecosystem",
    sector: { fr: "Logistique express et livraison", en: "Express Logistics & Delivery", ar: "الخدمات اللوجستية السريعة والتوصيل" },
    summary: {
      fr: "Logistique express et livraison.",
      en: "Express logistics and delivery.",
      ar: "الخدمات اللوجستية السريعة والتوصيل.",
    },
    mission: {
      fr: "Acheminer rapidement et de manière fiable les envois des particuliers et des entreprises.",
      en: "Deliver parcels for individuals and businesses quickly and reliably.",
      ar: "إيصال شحنات الأفراد والشركات بسرعة وموثوقية.",
    },
    focus: {
      fr: ["Logistique express", "Livraison"],
      en: ["Express logistics", "Delivery"],
      ar: ["الخدمات اللوجستية السريعة", "التوصيل"],
    },
  },
  {
    id: "tmotors",
    slug: "tmotors",
    name: "TMotors",
    logo: "/logos/TMotors.webp",
    url: null,
    listed: true,
    order: 6,
    cluster: "mobility",
    relationship: "ecosystem",
    sector: { fr: "Automobile et transport", en: "Automotive & Transportation", ar: "السيارات والنقل" },
    summary: {
      fr: "Automobile et transport.",
      en: "Automotive and transportation.",
      ar: "السيارات والنقل.",
    },
    mission: {
      fr: "Contribuer à des solutions de transport adaptées aux besoins des personnes et des entreprises.",
      en: "Contribute transport solutions suited to the needs of people and businesses.",
      ar: "الإسهام في حلول نقل تلائم احتياجات الأفراد والشركات.",
    },
    focus: {
      fr: ["Automobile", "Transport"],
      en: ["Automotive", "Transportation"],
      ar: ["السيارات", "النقل"],
    },
  },
  {
    id: "toumai-tech",
    slug: "toumai-tech",
    name: "Toumai Tech",
    logo: null,
    url: null,
    listed: true,
    order: 7,
    cluster: "technology",
    relationship: "ecosystem",
    sector: { fr: "Technologies et solutions numériques", en: "Technology & Digital Solutions", ar: "التكنولوجيا والحلول الرقمية" },
    summary: {
      fr: "Solutions technologiques et numériques pour les entreprises et les institutions.",
      en: "Technology and digital solutions for businesses and institutions.",
      ar: "حلول تقنية ورقمية للشركات والمؤسسات.",
    },
    mission: {
      fr: "Accompagner les entreprises et les institutions dans leurs projets technologiques.",
      en: "Support businesses and institutions in their technology projects.",
      ar: "مرافقة الشركات والمؤسسات في مشاريعها التقنية.",
    },
    focus: {
      fr: ["Solutions numériques", "Projets technologiques"],
      en: ["Digital solutions", "Technology projects"],
      ar: ["الحلول الرقمية", "المشاريع التقنية"],
    },
  },
  {
    id: "toumai-tronix",
    slug: "toumai-tronix",
    name: "Toumai Tronix",
    logo: "/logos/TTronix.webp",
    url: null,
    listed: true,
    order: 8,
    cluster: "technology",
    relationship: "ecosystem",
    sector: { fr: "Électronique et distribution technologique", en: "Electronics & Technology Distribution", ar: "الإلكترونيات وتوزيع التكنولوجيا" },
    summary: {
      fr: "Distribution d’équipements électroniques et technologiques.",
      en: "Distribution of electronics and technology equipment.",
      ar: "توزيع الأجهزة الإلكترونية والمعدات التقنية.",
    },
    mission: {
      fr: "Rendre accessibles les équipements électroniques et technologiques.",
      en: "Make electronics and technology equipment accessible.",
      ar: "إتاحة الأجهزة الإلكترونية والمعدات التقنية.",
    },
    focus: {
      fr: ["Électronique", "Distribution d’équipements technologiques"],
      en: ["Electronics", "Technology equipment distribution"],
      ar: ["الإلكترونيات", "توزيع المعدات التقنية"],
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
    cluster: "technology",
    relationship: "ecosystem",
    sector: { fr: "Intelligence artificielle", en: "Artificial Intelligence", ar: "الذكاء الاصطناعي" },
    summary: {
      fr: "Intelligence artificielle et automatisation.",
      en: "Artificial intelligence and automation.",
      ar: "الذكاء الاصطناعي والأتمتة.",
    },
    mission: {
      fr: "Mettre l’intelligence artificielle et l’automatisation au service d’usages concrets.",
      en: "Put artificial intelligence and automation to work for practical uses.",
      ar: "توظيف الذكاء الاصطناعي والأتمتة في استخدامات عملية.",
    },
    focus: {
      fr: ["Intelligence artificielle", "Automatisation"],
      en: ["Artificial intelligence", "Automation"],
      ar: ["الذكاء الاصطناعي", "الأتمتة"],
    },
  },
  {
    id: "tstore",
    slug: "tstore",
    name: "TStore",
    logo: "/logos/TStore.webp",
    url: null,
    listed: true,
    order: 10,
    cluster: "commerce",
    relationship: "ecosystem",
    sector: { fr: "Commerce numérique", en: "Digital Commerce", ar: "التجارة الرقمية" },
    summary: {
      fr: "Commerce en ligne et place de marché numérique.",
      en: "E-commerce and digital marketplace.",
      ar: "التجارة الإلكترونية والسوق الرقمي.",
    },
    mission: {
      fr: "Rapprocher vendeurs et acheteurs grâce au commerce en ligne.",
      en: "Bring sellers and buyers together through online commerce.",
      ar: "التقريب بين البائعين والمشترين عبر التجارة الإلكترونية.",
    },
    focus: {
      fr: ["Commerce en ligne", "Place de marché numérique"],
      en: ["E-commerce", "Digital marketplace"],
      ar: ["التجارة الإلكترونية", "السوق الرقمي"],
    },
  },
  {
    id: "toumai-academy",
    slug: "toumai-academy",
    name: "Toumai Academy",
    logo: "/logos/TAcademy.webp",
    url: null,
    listed: true,
    order: 11,
    cluster: "education",
    relationship: "ecosystem",
    sector: { fr: "Éducation et développement professionnel", en: "Education & Professional Development", ar: "التعليم والتطوير المهني" },
    summary: {
      fr: "Formation, intégration et développement des compétences au sein de l’écosystème et au-delà.",
      en: "Training, onboarding and skills development across the ecosystem and beyond.",
      ar: "التدريب والإدماج وتنمية المهارات داخل المنظومة وخارجها.",
    },
    mission: {
      fr: "Former les personnes qui bâtissent l’écosystème TOUMAI.",
      en: "Develop the people who build the TOUMAI ecosystem.",
      ar: "إعداد الأشخاص الذين يبنون منظومة توماي.",
    },
    focus: {
      fr: ["Programme d’intégration des nouvelles recrues", "Formation professionnelle", "Développement des talents"],
      en: ["Onboarding programme for new recruits", "Professional training", "Talent development"],
      ar: ["برنامج إدماج الموظفين الجدد", "التدريب المهني", "تنمية المواهب"],
    },
  },

  // Kept in the registry, not shown (status not confirmed for this release).
  {
    id: "tventures",
    slug: "tventures",
    name: "TVentures",
    logo: "/logos/TVentures.webp",
    url: null,
    listed: false,
    order: 100,
    cluster: "finance",
    relationship: "ecosystem",
    sector: { fr: "Investissement", en: "Investment", ar: "الاستثمار" },
    summary: { fr: "Investissement et partenariats stratégiques.", en: "Investment and strategic partnerships.", ar: "الاستثمار والشراكات الاستراتيجية." },
    mission: { fr: "", en: "", ar: "" },
    focus: { fr: [], en: [], ar: [] },
  },
];

export const CLUSTERS: ClusterId[] = ["finance", "infrastructure", "mobility", "technology", "commerce", "education"];

/** Ventures shown on the site, in display order. */
export const listedVentures = ventures.filter((v) => v.listed).sort((a, b) => a.order - b.order);

export function venturesIn(cluster: ClusterId) {
  return listedVentures.filter((v) => v.cluster === cluster);
}

export function getVenture(slug: string) {
  return listedVentures.find((v) => v.slug === slug);
}

/** The venture's clickable website URL, or null. */
export function activeUrl(v: Venture) {
  return v.url && v.linkActive !== false ? v.url : null;
}
