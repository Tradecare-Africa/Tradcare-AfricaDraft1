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
  logo: '/images/logo-dark.png',
  logoLight: '/images/logo-light.png',
  // TODO: LinkedIn and X have no profile on the original site either — replace '#' with real URLs.
  socials: [
    { label: 'LinkedIn', href: '#' },
    { label: 'Facebook', href: 'https://web.facebook.com/tradecareafrica/' },
    { label: 'X (Twitter)', href: '#' },
  ],
  downloads: [
    { label: 'Investor Deck (PDF)', href: '/assets/aistudio/TradeCare_Investor_Deck_V14_Presentation2_df68512b.pdf' },
    { label: 'Brand Colour Palette', href: '/assets/aistudio/Trade_Care_Africa_2579ed64.png' },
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
  hero: '/images/background/investors_background_image_description.png',
  founder: '/images/team/1.png',
  academy: '/images/background/slider-2-1.jpg',
  zaosafi: '/images/resources/trade-care-project-4.jpg',
  farmdatapod: '/images/background/farmer_background_image.png',
  tcert: '/images/background/consumer_background_image.png',
  market: '/images/projects/1.png',
  macadamia: '/images/projects/Untitled design/2.png',
  gardens: '/images/resources/about-four-1-11.jpg',
} as const;

/** Alt text for the IMG photos (checked against the images). */
export const IMG_ALT: Record<keyof typeof IMG, string> = {
  hero: 'Terraced highland smallholder farms in Kenya at sunrise',
  founder: 'Joyce Wambui Gema, Founder and CEO of Tradecare Africa',
  academy: 'Raised vegetable beds in wooden crates at a farm',
  zaosafi: 'Leafy greens growing in raised sack beds',
  farmdatapod: 'Farmer holding a phone with a QR code and fresh greens in a vegetable field',
  tcert: 'Woman and child with a basket of vegetables carrying QR traceability labels',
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
  'idh-extension-pilot': { src: '/images/academy_training_field_1793344044305.jpg', alt: 'Trainer leading a field session with smallholder farmers (illustrative photo)', toSupply: true },
  'fresh-produce-exporters-association': { src: '/images/market_export_packhouse_1793344064517.jpg', alt: 'Packed produce at a cold-chain packhouse (illustrative photo)', toSupply: true },
  'dutch-embassy-safe-food-systems': { src: '/images/zao_safi_harvest_1793344045547.jpg', alt: 'Farmer with crates of freshly harvested produce (illustrative photo)', toSupply: true },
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
