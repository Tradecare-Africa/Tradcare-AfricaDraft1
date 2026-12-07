import { CASE_STUDIES, DIVISIONS, DIVISIONS_DETAILED } from '@/data/tradecareData';

export const SITE = {
  name: 'Tradecare Africa',
  legalName: 'Tradecare Africa Limited',
  tagline: 'One company. The whole chain.',
  description:
    'Tradecare Africa is a women-led Kenyan agri-services company trading since 2014. Operating a comprehensive Service Ecosystem under a single supply-chain control tower to connect smallholder farmers with high-value formal markets.',
  email: 'info@tradecareafrica.com',
  // TODO(confirm): address wording kept as-is; only the map coordinates changed. Please confirm it matches the new pin.
  address: 'Nairobi, Kenya',
  fieldHubs: 'Field Hubs: Kiambu (Lari / Kinale) & Embu County',
  phone: '+254 781 050 960',
  logo: '/images/logos/tradecare-africa.png',
  logoLight: '/images/logos/tradecare-africa-light.png',
  // TODO: LinkedIn and X have no profile on the original site either — replace '#' with real URLs.
  socials: [
    { label: 'LinkedIn', href: '#' },
    { label: 'Facebook', href: 'https://web.facebook.com/tradecareafrica/' },
    { label: 'X (Twitter)', href: '#' },
  ],
  downloads: [
    { label: 'Investor Deck (PDF)', href: '/assets/aistudio/TradeCare_Investor_Deck_V14_Presentation2_df68512b.pdf' },
  ],
};

/**
 * Product websites in the Tradecare ecosystem (ecosystem bar, footer, search).
 * Single source for the external URLs.
 */
export const PRODUCT_SITES = [
  {
    slug: 'academy',
    name: 'Tradecare Academy',
    oneLiner: 'Train your team or yourself',
    url: 'https://academy.tradecareafrica.com', // TODO(confirm domain)
  },
  {
    slug: 'zaosafi',
    name: 'Zao Safi',
    oneLiner: 'Sell or buy quality produce',
    url: 'https://zaosafi.com', // TODO(confirm domain)
  },
  {
    slug: 'farmdatapod',
    name: 'Farm Data Pod',
    oneLiner: 'Digitise your farms and supply chain',
    url: 'https://farmdatapod.com', // TODO(confirm domain)
  },
  {
    slug: 'tcert',
    name: 'T-Cert',
    oneLiner: 'Manage certification and audits',
    url: 'https://tcert.tradecareafrica.com', // TODO(confirm domain)
  },
  {
    slug: 'market',
    name: 'Tradecare Market',
    oneLiner: 'Buy and sell certified produce',
    url: 'https://market.tradecareafrica.com', // TODO(confirm domain)
  },
] as const;

export type ProductSite = (typeof PRODUCT_SITES)[number];

/** Canonical site URL for metadata, sitemap and robots. Set NEXT_PUBLIC_SITE_URL in production. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://tradecareafrica.com').replace(/\/$/, '');

/** Office location (1°13'42.2"S 36°44'35.4"E). Used by the footer, contact page map and JSON-LD. */
export const LOCATION = {
  lat: -1.2283976,
  lng: 36.7431617,
  mapsUrl: 'https://www.google.com/maps?q=-1.2283976,36.7431617',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=-1.2283976,36.7431617',
  embedUrl: 'https://www.google.com/maps?q=-1.2283976,36.7431617&z=16&output=embed',
} as const;

/** Base route for the Service Ecosystem (formerly /divisions; old URLs redirect in next.config.ts). */
export const ECOSYSTEM_PATH = '/service-ecosystem';

export const IMG = {
  hero: '/images/african-agriculture/kenya-farmland-aerial.jpg',
  founder: '/images/team/1.png',
  academy: '/images/background/slider-2-1.jpg',
  zaosafi: '/images/resources/trade-care-project-4.jpg',
  farmdatapod: '/images/heroes/farmdatapod-farmer-tablet.jpg',
  tcert: '/images/heroes/tcert-quality-sorting.jpg',
  market: '/images/projects/1.png',
  macadamia: '/images/projects/Untitled design/2.png',
  gardens: '/images/resources/about-four-1-11.jpg',
} as const;

/**
 * Page-header (hero) photos for every page except the home page, each chosen to match what the page is about.
 * Illustrative Pexels photos, saved in public/images/heroes/ (see docs/image-replacements.md).
 */
export const HERO_IMG = {
  about: '/images/heroes/about-women-farmers-harvest.jpg',
  founder: '/images/heroes/founder-woman-farmer-harvest.jpg',
  team: '/images/heroes/team-farmers-in-field.jpg',
  contact: '/images/heroes/contact-partnership-handshake.jpg',
  projects: '/images/heroes/impact-coffee-harvest.jpg',
  ecosystem: '/images/heroes/ecosystem-farm-to-market-loading.jpg',
  legal: '/images/heroes/legal-signing-documents.jpg',
  academy: '/images/african-agriculture/nigeria-crop-inspection.jpg',
  zaosafi: '/images/heroes/zaosafi-avocado-harvest.jpg',
  farmdatapod: '/images/heroes/farmdatapod-farmer-tablet.jpg',
  tcert: '/images/heroes/tcert-quality-sorting.jpg',
  market: '/images/heroes/market-produce-crates.jpg',
} as const;

/** Alt text for the IMG photos (checked against the images). */
export const IMG_ALT: Record<keyof typeof IMG, string> = {
  hero: 'Aerial view of patchwork smallholder farms in Mau Narok, Kenya',
  founder: 'Joyce Wambui Gema, Founder and CEO of Tradecare Africa',
  academy: 'Raised vegetable beds in wooden crates at a farm',
  zaosafi: 'Leafy greens growing in raised sack beds',
  farmdatapod: 'Farmer checking mangoes on the tree with a tablet',
  tcert: 'Workers sorting tomatoes on a quality-control line',
  market: 'Baskets of fresh fruit and vegetables at a market stall',
  macadamia: 'Green macadamia nuts growing on a tree',
  gardens: 'Raised vegetable beds on wooden crates at a farm',
};

/** Service Ecosystem product slug ← short product id */
export const PRODUCT_SLUG = {
  train: 'academy',
  produce: 'zaosafi',
  digitise: 'farmdatapod',
  assure: 'tcert',
  connect: 'market',
} as const;

export type ProductSlug = (typeof PRODUCT_SLUG)[keyof typeof PRODUCT_SLUG];

export const ecosystemList = DIVISIONS.map((d) => {
  const slug = PRODUCT_SLUG[d.id];
  return { ...d, slug, href: `${ECOSYSTEM_PATH}/${slug}`, image: IMG[slug], imageAlt: IMG_ALT[slug], detail: DIVISIONS_DETAILED[slug] };
});

/**
 * Case-study images. Kinale, IDH, FPEA and Dutch Embassy use illustrative photos until real ones are supplied
 * (`toSupply: true` shows a "[Photo to supply]" note on the case page).
 */
export const PROJECT_IMAGES: Record<string, { src: string; alt: string; toSupply?: boolean }> = {
  kinale: { src: '/images/african-agriculture/kenya-farmland-aerial.jpg', alt: 'Aerial view of smallholder farmland in Kenya (illustrative photo)', toSupply: true },
  'idh-extension-pilot': { src: '/images/african-agriculture/nigeria-crop-inspection.jpg', alt: 'Farmer examining crops in the field (illustrative photo)', toSupply: true },
  'fresh-produce-exporters-association': { src: '/images/heroes/market-produce-crates.jpg', alt: 'Crates of fresh produce ready for distribution (illustrative photo)', toSupply: true },
  'dutch-embassy-safe-food-systems': { src: '/images/heroes/zaosafi-avocado-harvest.jpg', alt: 'Farmer with crates of freshly harvested produce (illustrative photo)', toSupply: true },
  embu: { src: IMG.macadamia, alt: IMG_ALT.macadamia },
  lari: { src: IMG.gardens, alt: IMG_ALT.gardens },
};

const PROJECT_IMAGE_FALLBACK = { src: IMG.hero, alt: `${IMG_ALT.hero} (illustrative photo)`, toSupply: true };

export const projectList = CASE_STUDIES.map((c) => {
  const img = PROJECT_IMAGES[c.id] ?? PROJECT_IMAGE_FALLBACK;
  return { ...c, href: `/projects/${c.id}`, image: img.src, imageAlt: img.alt, imageToSupply: Boolean(img.toSupply) };
});

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about',
    children: [
      { label: 'Our Partners & Network', href: '/about#partners' },
    ],
  },
  {
    label: 'Service Ecosystem',
    href: ECOSYSTEM_PATH,
    children: ecosystemList.map((d) => ({ label: `${d.verb.charAt(0)}${d.verb.slice(1).toLowerCase()} · ${d.name}`, href: d.href })),
  },
  {
    label: 'Impact',
    href: '/projects',
    children: projectList.map((p) => ({ label: p.title, href: p.href })),
  },
  { label: 'Founder', href: '/founder' },
  { label: 'Team', href: '/team' },
  { label: 'Contact', href: '/contact' },
];
