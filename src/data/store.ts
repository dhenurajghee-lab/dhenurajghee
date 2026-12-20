import a2Ghee500mlClaypot from "@/assets/original/a2-ghee-500ml-claypot.jpeg";
import a2GheeFarmerJar from "@/assets/original/a2-ghee-farmer-jar.jpeg";
import fssaiCertificateJar from "@/assets/original/fssai-certificate-jar.jpeg";
import productLabelBanner from "@/assets/original/product-label-banner.jpeg";
import type { Product, SiteContent, StoreInfo } from "@/lib/cms-types";

export const STORE: StoreInfo = {
  name: "Dhenuraj Organic",
  brandShort: "DHENURAJ",
  operator: "The Defenders Group",
  tagline: "From the farms of Rajasthan to your home",
  productHeadline: "Dhenuraj A2 Gir Cow Ghee",
  productSubtitle: "Bilona Churned | Made From Curd",
  badge: "Made by Farmers | Bilona Method | FSSAI Certified | Lab Tested",
  whatsappNumber: "919609632119",
  phoneDisplay: "+91 9609632119",
  email: "dhenurajin@gmail.com",
  location: "Badsahpur, Gurugram, Haryana - 122004",
  farmLocation: "Village Seedpur, Rajasthan",
  delivery: "Delivery across India",
  fssaiLicenseNumber: "2082602003408",
  googleAnalyticsId: "",
  socials: {
    instagram: "",
    facebook: "",
  },
};

export const DEFAULT_SITE_CONTENT: SiteContent = {
  store: STORE,
  hero: {
    titleLine1: "Pure A2",
    titleAccent: "Gir Cow Ghee",
    descriptionLine1: "Bilona churned from curd in Rajasthan.",
    descriptionLine2: "100% pure ghee delivered across India.",
    ctaLabel: "Order on WhatsApp",
    secondaryLinkLabel: "View products",
    bandItems: [
      "100% Pure & Natural",
      "Pure Desi Goodness in Every Spoon",
      "Make in India",
    ],
    images: {
      main: a2Ghee500mlClaypot,
      secondary: a2GheeFarmerJar,
      tertiary: fssaiCertificateJar,
    },
  },
  homeSections: {
    bilonaEyebrow: "THE BILONA METHOD (ANCIENT VEDIC PROCESS)",
    bilonaTitle: "Crafted with patience,",
    bilonaTitleAccent: "from curd to golden ghee.",
    bilonaResult: "GOLDEN, AROMATIC, EASILY DIGESTIBLE A2 GIR COW GHEE",
    bilonaVideosEyebrow: "WATCH OUR ORIGINAL BILONA PROCESS",
    bilonaVideosTitle: "Real preparation from our farm kitchen",
    aboutEyebrow: "ABOUT US",
    aboutTitle: "Honesty, purity & health",
    aboutTitleAccent: "in every jar.",
    farmEyebrow: "OUR GIR COW FARM",
    farmTitle: "Nurtured in",
    farmDescription:
      "Thriving in the clean air, sunny climate & natural environment of Rajasthan, our Gir cows are loved and cared for like family — never machines.",
    farmImage: a2GheeFarmerJar,
    benefitsEyebrow: "WHY CHOOSE OUR A2 GIR COW GHEE?",
    benefitsTitle: "Everyday nourishment,",
    benefitsTitleAccent: "the Vedic way.",
    nutritionEyebrow: "PRODUCT LABEL & PACKAGING DETAILS",
    nutritionTitle: "Complete transparency on",
    nutritionTitleAccent: "every 500 ml jar.",
    labelBannerImage: productLabelBanner,
    certEyebrow: "PURITY & CERTIFICATION (TESTED & TRUSTED)",
    certTitle: "Certified quality you can",
    certTitleAccent: "verify.",
    certImage: fssaiCertificateJar,
    pantryEyebrow: "THE DHENURAJ PANTRY",
    pantryTitle: "Explore our",
    pantryTitleAccent: "pure staples.",
    howEyebrow: "EASY AS 1, 2, 3",
    howTitle: "From our farm to",
    howTitleAccent: "your home.",
    howSubtitle: "Ordering is a direct, honest conversation on WhatsApp.",
    howSteps: [
      {
        number: "01",
        title: "Tap Order on WhatsApp",
        text: "Choose your jar size and send us a quick message.",
      },
      {
        number: "02",
        title: "Confirm on chat",
        text: "Share your address and confirm price and India-wide delivery details.",
      },
      {
        number: "03",
        title: "Pay and receive",
        text: "Pay via UPI or payment link and receive pure A2 Gir Cow Ghee at your doorstep.",
      },
    ],
    closingEyebrow: "WE’RE JUST A MESSAGE AWAY",
    closingTitle: "Pure desi goodness in",
    closingTitleAccent: "every spoon.",
    closingCtaLabel: "Order on WhatsApp",
  },
  aboutPage: {
    introEyebrow: "ABOUT DHENURAJ ORGANIC",
    introTitleAccent: "honesty in every jar.",
    introDescription:
      "Farmers from Rajasthan, dedicated to purity & tradition. Bringing natural, chemical-free food directly from our farms.",
    storyEyebrow: "WHO WE ARE & OUR PROMISE",
    storyTitle: "Authentic A2 Gir Cow Ghee,",
    storyTitleAccent: "made with ancient wisdom.",
    storyImageMain: a2Ghee500mlClaypot,
    storyImageInset: a2GheeFarmerJar,
    farmSectionTitle: "Cows nurtured like family,",
    farmSectionTitleAccent: "not machines.",
    certTitle: "100% Natural.",
    certTitleAccent: "No preservatives, no adulteration.",
  },
  productsPage: {
    introEyebrow: "THE DHENURAJ ORGANIC PANTRY",
    introTitleAccent: "pure staples.",
    introDescription:
      "Choose your product and size, and we’ll confirm today’s price and delivery details on WhatsApp.",
    toolbarNote: "Prices shared directly on WhatsApp",
    bottomNote:
      "Delivery options and final prices are confirmed with you before you place your order.",
  },
  contactPage: {
    introEyebrow: "CONTACT INFORMATION",
    introTitle: "Questions? We’re",
    introTitleAccent: "right here.",
    introDescription:
      "Ask about Dhenuraj A2 Gir Cow Ghee, sizes, today’s prices or delivery. We’ll take it from there on WhatsApp.",
    cardEyebrow: "THE EASIEST WAY TO REACH US",
    cardTitle: "Say hello on",
    cardTitleAccent: "WhatsApp.",
    cardDescription:
      "Tell us what you’re looking for. We’ll share the current price, delivery details and how to pay by UPI or payment link.",
    paymentTitle: "Payment",
    paymentValue: "UPI or payment link",
    paymentNote: "Payment is arranged with you in the WhatsApp chat.",
  },
  heroHighlights: [
    "100% Pure & Natural",
    "Rich in Nutrition",
    "Boosts Immunity",
    "Good for Heart & Health",
    "Pure Desi Goodness in Every Spoon",
    "No Adulteration",
    "Make in India",
  ],
  aboutPillars: [
    {
      title: "Who We Are",
      description: "Farmers from Rajasthan, dedicated to purity & tradition.",
    },
    {
      title: "Farm-to-Family",
      description: "Bringing natural, chemical-free food directly from our farms.",
    },
    {
      title: "Our Specialty",
      description: "Authentic A2 Gir Cow Ghee, made with love & ancient wisdom.",
    },
    {
      title: "Our Promise",
      description: "Honesty, purity & health in every jar.",
    },
  ],
  farmFeatures: [
    {
      title: "Free Grazing",
      description: "Gir cows roam in open green pastures.",
    },
    {
      title: "Organic Fodder",
      description: "Fed with natural grass, grains & clean water.",
    },
    {
      title: "Cruelty-Free",
      description: "Ethical & stress-free milking practices.",
    },
    {
      title: "Fresh A2 Milk",
      description: "Daily source of nutrient-rich, high-quality milk.",
    },
    {
      title: "Loved & Cared",
      description: "Cows nurtured like family, not machines.",
    },
    {
      title: "Rajasthan's Natural Purity",
      description:
        "Thriving in the clean air, sunny climate & natural environment of Rajasthan, making the milk wholesome & healthy.",
    },
  ],
  bilonaSteps: [
    {
      step: "01",
      title: "MILK TO CURD",
      description: "Fresh A2 Gir cow milk is boiled & set into curd.",
    },
    {
      step: "02",
      title: "HAND-CHURNED",
      description: "Curd is churned with a wooden bilona to get makkhan.",
    },
    {
      step: "03",
      title: "SLOW HEATING",
      description: "Butter is gently simmered on a low flame in earthen pots.",
    },
    {
      step: "04",
      title: "NUTRIENT-RICH",
      description: "The traditional process preserves aroma & natural goodness.",
    },
    {
      step: "05",
      title: "PURE & AUTHENTIC",
      description: "No machines, no chemicals, only patience & purity.",
    },
  ],
  bilonaVideos: [
    {
      src: "/videos/bilona-curd-makkhan.mp4",
      step: "Step 01–02",
      title: "Cultured Curd & Hand-Churned Makkhan",
      caption: "Fresh A2 Gir cow milk set into curd in earthen pots and churned into makkhan.",
    },
    {
      src: "/videos/bilona-butter-simmer.mp4",
      step: "Step 03",
      title: "Simmering Makkhan in Clay Pots",
      caption: "Hand-churned butter gently simmering to separate pure golden ghee.",
    },
    {
      src: "/videos/bilona-chulha-pot.mp4",
      step: "Step 04",
      title: "Slow Wood-Fire Heating on Chulha",
      caption: "Traditional slow heating in earthen pots preserves aroma & natural goodness.",
    },
    {
      src: "/videos/bilona-golden-ghee.mp4",
      step: "Step 05",
      title: "Golden, Aromatic A2 Gir Cow Ghee",
      caption: "No machines, no chemicals — pure desi goodness ready for every spoon.",
    },
  ],
  gheeBenefits: [
    {
      title: "Rich in Good Fats",
      description: "Omega-3 & Omega-6 for overall wellness.",
    },
    {
      title: "Boosts Digestion",
      description: "Improves gut health & metabolism.",
    },
    {
      title: "Heart Friendly",
      description: "Helps maintain good cholesterol balance.",
    },
    {
      title: "Sharpens Mind",
      description: "Enhances memory & brain function.",
    },
    {
      title: "Strong Joints",
      description: "Provides strength to bones & flexibility to joints.",
    },
    {
      title: "Daily Energy",
      description: "Builds stamina & immunity for everyday life.",
    },
  ],
  packagingDetails: [
    { label: "Ingredients", value: "A2 Cow Milk" },
    { label: "Net Volume", value: "500 ml (shown on jar mockup)" },
    { label: "Best Before", value: "12 Months from the Date of Packaging" },
    {
      label: "Storage Instructions",
      value: "Keep in a Cool, Dry Place Away from Direct Sunlight",
    },
  ],
  nutritionalInfo: [
    { nutrient: "Energy (Kcal)", value: "897" },
    { nutrient: "Protein (g)", value: "0.3" },
    { nutrient: "Total Fat (g)", value: "99.8" },
    { nutrient: "Saturated Fat (g)", value: "62.1" },
    { nutrient: "Carbohydrate (g)", value: "0.0" },
    { nutrient: "Sugar (g)", value: "0.0" },
    { nutrient: "Cholesterol (mg)", value: "0.0" },
    { nutrient: "Calcium (mg)", value: "3.2" },
    { nutrient: "Vitamin A (IU)", value: "720" },
    { nutrient: "Trans Fat (g)", value: "0.0" },
  ],
  certifications: [
    {
      title: "FSSAI Licensed",
      description: "Certified & approved for quality. (FSSAI No. 2082602003408)",
    },
    {
      title: "Lab Tested",
      description: "Independent reports proving purity.",
    },
    {
      title: "Government Certified",
      description: "MSME certified, and legally registered under the Ministry of Corporate Affairs.",
    },
    {
      title: "100% Natural",
      description: "No preservatives, no adulteration.",
    },
  ],
  products: [
    {
      id: "ghee-500ml",
      name: "Dhenuraj A2 Gir Cow Ghee",
      category: "Bilona Churned | Made From Curd",
      description:
        "Authentic A2 Gir Cow Ghee from Village Seedpur, Rajasthan — hand-churned from curd and slow-heated in earthen pots. Ingredients: A2 Cow Milk.",
      image: a2Ghee500mlClaypot,
      secondaryImage: productLabelBanner,
      sizes: ["500 ml", "1 L"],
      priceBySize: { "500 ml": "", "1 L": "" },
    },
    {
      id: "ghee-farmer",
      name: "A2 Gir Cow Ghee — Farm Fresh Batch",
      category: "Made by Farmers | Rajasthan",
      description:
        "Made from fresh A2 milk of free-grazing Gir cows fed with organic fodder. 100% Pure & Natural with no preservatives or adulteration.",
      image: a2GheeFarmerJar,
      secondaryImage: a2Ghee500mlClaypot,
      sizes: ["500 ml", "1 L"],
      priceBySize: { "500 ml": "", "1 L": "" },
    },
    {
      id: "ghee-certified",
      name: "A2 Gir Cow Ghee — Certified Family Pack",
      category: "FSSAI Certified | Lab Tested",
      description:
        "FSSAI Licensed (No. 2082602003408), lab tested, and MSME certified. Golden, aromatic, easily digestible A2 Gir Cow Ghee for daily family wellness.",
      image: fssaiCertificateJar,
      secondaryImage: productLabelBanner,
      sizes: ["1 L", "2 L"],
      priceBySize: { "1 L": "", "2 L": "" },
    },
  ],
};

export const PRODUCTS = DEFAULT_SITE_CONTENT.products;

export function orderMessage(
  productName?: string,
  size?: string,
  brandName = STORE.name
): string {
  if (productName && size) {
    return `Hi ${brandName}, I want to order ${productName} (${size}). Please share price and delivery details.`;
  }

  return `Hi ${brandName}, please share your A2 Gir Cow Ghee prices and delivery details.`;
}

export function whatsappUrl(message: string, whatsappNumber = STORE.whatsappNumber): string {
  const cleanNumber = whatsappNumber.replace(/\D/g, "") || STORE.whatsappNumber;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function priceFor(product: Product, size: string): string {
  return product.priceBySize[size] || "Price shared on WhatsApp";
}
