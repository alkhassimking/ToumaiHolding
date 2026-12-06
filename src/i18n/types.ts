export type Locale = "fr" | "ar" | "en";

export type PageKey =
  | "home"
  | "about"
  | "governance"
  | "group"
  | "industries"
  | "ecosystem"
  | "innovation"
  | "investment"
  | "partnerships"
  | "academy"
  | "news"
  | "careers"
  | "contact"
  | "legal"
  | "privacy"
  | "terms"
  | "cookies";

export type ClusterId = "finance" | "infrastructure" | "mobility" | "technology" | "commerce" | "education";

/** Relationship of a venture with the parent company (set only when confirmed). */
export type Relationship = "ecosystem" | "subsidiary" | "participation" | "brand" | "project";

/** Operational status, shown only when verified. */
export type VentureStatus = "operating" | "development";

/** Top-level navigation groups. */
export type MenuId = "group" | "business" | "innovation" | "media" | "contact";

/** Navigation entries (see src/config/navigation.ts for destinations). */
export type NavItemId =
  | "about"
  | "governance"
  | "ecosystem"
  | "sectors"
  | "approach"
  | "companies"
  | "opportunities"
  | "partnerships"
  | "technology"
  | "infrastructure"
  | "innovationApproach"
  | "academy"
  | "news"
  | "careers"
  | "contactUs"
  | "corporateInfo";

export interface TitledText {
  title: string;
  body: string;
}

export interface PageMeta {
  /** <title> without brand suffix and meta description */
  title: string;
  description: string;
  /** Visible page header */
  kicker: string;
  heading: string;
  lead: string;
}

export interface Dictionary {
  langName: string;
  meta: { siteTitle: string; siteDescription: string; ogAlt: string };
  ui: {
    skip: string;
    menu: string;
    close: string;
    language: string;
    suggest: string;
    suggestAction: string;
    dismiss: string;
    learnMore: string;
    visitSite: string;
    viewAll: string;
    websiteSoon: string;
    domainPending: string;
    contactUs: string;
    email: string;
    phone: string;
    address: string;
    breadcrumbHome: string;
    breadcrumbLabel: string;
    externalLink: string;
    openMenu: string;
  };
  nav: {
    /** Accessible name of the logo link; must contain the visible word "TOUMAI". */
    home: string;
    menus: Record<MenuId, { label: string; intro: string }>;
    items: Record<NavItemId, string>;
    pages: Record<PageKey, string>;
  };
  pages: Record<PageKey, PageMeta>;
  home: {
    heroTitle: string;
    heroLead: string[];
    heroPrimary: string;
    heroSecondary: string;
    facts: { hqLabel: string; hqValue: string; companies: string; sectors: string };
    mapCaption: string;
    chad: string;
    introTitle: string;
    introBody: string[];
    nameTitle: string;
    nameBody: string;
    groupTitle: string;
    groupLead: string;
    ecosystemTitle: string;
    ecosystemLead: string;
    ecosystemCta: string;
    innovationTitle: string;
    innovationLead: string;
    investmentTitle: string;
    investmentLead: string;
    partnersBody: string;
    academyBody: string;
    newsBody: string;
    careersBody: string;
    contactTitle: string;
    contactLead: string;
  };
  activity: {
    kicker: string;
    title: string;
    registeredLabel: string;
    registeredIntro: string;
    statement: string;
    componentsTitle: string;
    components: string[];
    strategyLabel: string;
    strategy: string;
    officialWording: string;
    note: string;
    parentTitle: string;
    parentBody: string;
    structureTitle: string;
    structure: TitledText[];
  };
  about: {
    storyTitle: string;
    story: string[];
    visionTitle: string;
    vision: string;
    missionTitle: string;
    mission: TitledText[];
    valuesTitle: string;
    values: TitledText[];
    profileTitle: string;
    profile: { label: string; value: string }[];
  };
  governance: {
    structureTitle: string;
    structure: TitledText[];
    principlesTitle: string;
    principles: TitledText[];
    relationshipsTitle: string;
    relationshipsBody: string;
    infoTitle: string;
    infoIntro: string;
  };
  group: {
    directoryTitle: string;
    count: string;
    clusters: Record<ClusterId, TitledText>;
    relationship: Record<Relationship, string>;
    status: Record<VentureStatus, string>;
    profile: {
      sector: string;
      mission: string;
      services: string;
      relationship: string;
      status: string;
      website: string;
      cluster: string;
      parentTitle: string;
      parentBody: string;
      siblings: string;
      contact: string;
    };
  };
  industries: { note: string; companies: string };
  ecosystem: {
    hub: string;
    hubSub: string;
    hint: string;
    mapTitle: string;
    layersTitle: string;
    layers: TitledText[];
  };
  innovation: {
    pillarsTitle: string;
    pillars: TitledText[];
    infrastructureTitle: string;
    infrastructureLead: string;
    infrastructure: TitledText[];
    principlesTitle: string;
    principles: TitledText[];
  };
  investment: {
    roleTitle: string;
    roleBody: string;
    approachTitle: string;
    approach: TitledText[];
    opportunitiesTitle: string;
    opportunitiesBody: string;
    opportunities: TitledText[];
    cta: string;
  };
  partnerships: { typesTitle: string; types: TitledText[]; principlesTitle: string; principles: string[]; cta: string };
  academy: {
    programTitle: string;
    programNote: string;
    body: string[];
    focusTitle: string;
    focus: TitledText[];
    cta: string;
  };
  news: { emptyTitle: string; emptyBody: string; press: string };
  careers: {
    whyTitle: string;
    why: TitledText[];
    openingsTitle: string;
    emptyTitle: string;
    emptyBody: string;
    spontaneous: string;
  };
  contact: {
    officeTitle: string;
    inquiriesTitle: string;
    inquiries: (TitledText & { subject: string })[];
    note: string;
  };
  legal: {
    updated: string;
    notice: {
      intro: string;
      name: string;
      brand: string;
      form: string;
      rccm: string;
      nif: string;
      address: string;
      email: string;
      phone: string;
      activity: string;
      activityNote: string;
      hosting: string;
      ip: TitledText;
      history: TitledText;
    };
    privacy: { intro: string; sections: TitledText[] };
    terms: { intro: string; sections: TitledText[] };
    cookies: { intro: string; sections: TitledText[] };
  };
  footer: {
    tagline: string;
    cols: { group: string; investments: string; innovation: string; companies: string; legal: string; contact: string };
    rights: string;
    social: string;
    legalId: string;
  };
}
