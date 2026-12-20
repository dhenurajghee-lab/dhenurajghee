export type StoreInfo = {
  name: string;
  brandShort: string;
  operator: string;
  tagline: string;
  productHeadline: string;
  productSubtitle: string;
  badge: string;
  whatsappNumber: string;
  phoneDisplay: string;
  email: string;
  location: string;
  farmLocation: string;
  delivery: string;
  fssaiLicenseNumber: string;
  googleAnalyticsId: string;
  socials: {
    instagram: string;
    facebook: string;
  };
};

export type TitleDescriptionItem = {
  title: string;
  description: string;
};

export type BilonaStep = {
  step: string;
  title: string;
  description: string;
};

export type BilonaVideo = {
  src: string;
  step: string;
  title: string;
  caption: string;
};

export type PackagingDetail = {
  label: string;
  value: string;
};

export type NutritionalRow = {
  nutrient: string;
  value: string;
};

export type HowStep = {
  number: string;
  title: string;
  text: string;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  secondaryImage?: string;
  sizes: string[];
  priceBySize: Record<string, string>;
};

export type HeroContent = {
  titleLine1: string;
  titleAccent: string;
  descriptionLine1: string;
  descriptionLine2: string;
  ctaLabel: string;
  secondaryLinkLabel: string;
  bandItems: string[];
  images: {
    main: string;
    secondary: string;
    tertiary: string;
  };
};

export type HomeSectionsContent = {
  bilonaEyebrow: string;
  bilonaTitle: string;
  bilonaTitleAccent: string;
  bilonaResult: string;
  bilonaVideosEyebrow: string;
  bilonaVideosTitle: string;
  aboutEyebrow: string;
  aboutTitle: string;
  aboutTitleAccent: string;
  farmEyebrow: string;
  farmTitle: string;
  farmDescription: string;
  farmImage: string;
  benefitsEyebrow: string;
  benefitsTitle: string;
  benefitsTitleAccent: string;
  nutritionEyebrow: string;
  nutritionTitle: string;
  nutritionTitleAccent: string;
  labelBannerImage: string;
  certEyebrow: string;
  certTitle: string;
  certTitleAccent: string;
  certImage: string;
  pantryEyebrow: string;
  pantryTitle: string;
  pantryTitleAccent: string;
  howEyebrow: string;
  howTitle: string;
  howTitleAccent: string;
  howSubtitle: string;
  howSteps: HowStep[];
  closingEyebrow: string;
  closingTitle: string;
  closingTitleAccent: string;
  closingCtaLabel: string;
};

export type AboutPageContent = {
  introEyebrow: string;
  introTitleAccent: string;
  introDescription: string;
  storyEyebrow: string;
  storyTitle: string;
  storyTitleAccent: string;
  storyImageMain: string;
  storyImageInset: string;
  farmSectionTitle: string;
  farmSectionTitleAccent: string;
  certTitle: string;
  certTitleAccent: string;
};

export type ProductsPageContent = {
  introEyebrow: string;
  introTitleAccent: string;
  introDescription: string;
  toolbarNote: string;
  bottomNote: string;
};

export type ContactPageContent = {
  introEyebrow: string;
  introTitle: string;
  introTitleAccent: string;
  introDescription: string;
  cardEyebrow: string;
  cardTitle: string;
  cardTitleAccent: string;
  cardDescription: string;
  paymentTitle: string;
  paymentValue: string;
  paymentNote: string;
};

export type SiteContent = {
  store: StoreInfo;
  hero: HeroContent;
  homeSections: HomeSectionsContent;
  aboutPage: AboutPageContent;
  productsPage: ProductsPageContent;
  contactPage: ContactPageContent;
  heroHighlights: string[];
  aboutPillars: TitleDescriptionItem[];
  farmFeatures: TitleDescriptionItem[];
  bilonaSteps: BilonaStep[];
  bilonaVideos: BilonaVideo[];
  gheeBenefits: TitleDescriptionItem[];
  packagingDetails: PackagingDetail[];
  nutritionalInfo: NutritionalRow[];
  certifications: TitleDescriptionItem[];
  products: Product[];
};

export type CmsEnvelope = {
  draft: SiteContent;
  published: SiteContent;
  updatedAt: string;
  publishedAt: string;
  hasUnpublishedChanges: boolean;
};
