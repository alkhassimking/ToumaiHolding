export type Locale = "fr" | "ar" | "en";

export type PageKey =
  | "home"
  | "about"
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
    backTo: string;
    websiteSoon: string;
    domainPending: string;
    explore: string;
    contactUs: string;
    email: string;
    phone: string;
    address: string;
    breadcrumbHome: string;
    externalLink: string;
  };
  nav: {
    home: string;
    groupMenu: string;
    groupMenuIntro: string;
    activityMenu: string;
    activityMenuIntro: string;
    companiesMenu: string;
    pages: Record<PageKey, string>;
  };
  pages: Record<PageKey, PageMeta>;
  home: {
    heroKicker: string;
    heroTitle: string;
    heroLead: string;
    heroPrimary: string;
    heroSecondary: string;
    heroLegal: string;
    pillars: TitledText[];
    groupTitle: string;
    groupLead: string;
    ecosystemTitle: string;
    ecosystemLead: string;
    industriesTitle: string;
    industriesLead: string;
    originTitle: string;
    originBody: string;
    originMap: string;
    chad: string;
    academyTitle: string;
    academyBody: string;
    ctaTitle: string;
    ctaBody: string;
  };
  activity: {
    title: string;
    intro: string;
    statement: string;
    registeredBadge: string;
    officialWording: string;
    cards: TitledText[];
    parentTitle: string;
    parentBody: string;
    structureTitle: string;
    structure: TitledText[];
    note: string;
  };
  about: {
    storyTitle: string;
    story: string[];
    nameTitle: string;
    nameBody: string;
    visionTitle: string;
    vision: string;
    missionTitle: string;
    mission: TitledText[];
    valuesTitle: string;
    values: TitledText[];
    profileTitle: string;
    profile: { label: string; value: string }[];
  };
  group: {
    directoryTitle: string;
    count: string;
    clusters: Record<ClusterId, TitledText>;
    relationship: Record<Relationship, string>;
    profile: {
      overview: string;
      sector: string;
      mission: string;
      services: string;
      relationship: string;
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
    layersTitle: string;
    layers: TitledText[];
  };
  innovation: { pillarsTitle: string; pillars: TitledText[]; principlesTitle: string; principles: TitledText[] };
  investment: {
    roleTitle: string;
    roleBody: string;
    approachTitle: string;
    approach: TitledText[];
    opportunitiesTitle: string;
    opportunitiesBody: string;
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
      publisher: string;
      name: string;
      brand: string;
      form: string;
      rccm: string;
      nif: string;
      address: string;
      email: string;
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
    groupCol: string;
    companiesCol: string;
    legalCol: string;
    contactCol: string;
    rights: string;
    registration: string;
    social: string;
  };
}
