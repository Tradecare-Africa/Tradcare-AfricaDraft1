import { Database, GraduationCap, ShieldCheck, Sprout, Truck, type LucideIcon } from 'lucide-react';

export const PRODUCT_ICONS: Record<string, LucideIcon> = {
  academy: GraduationCap,
  zaosafi: Sprout,
  farmdatapod: Database,
  tcert: ShieldCheck,
  market: Truck,
};

type Logo = { src: string; width: number; height: number };

/** Square product marks for small tiles (menus, product cards). Products without a logo fall back to PRODUCT_ICONS. */
export const PRODUCT_MARKS: Partial<Record<string, Logo>> = {
  academy: { src: '/images/logos/tradecare-academy-mark.png', width: 191, height: 256 },
  zaosafi: { src: '/images/logos/zao-safi-o-mark.png', width: 204, height: 204 },
  farmdatapod: { src: '/images/logos/farm-data-pod.png', width: 600, height: 608 },
  tcert: { src: '/images/logos/t-cert.png', width: 350, height: 400 },
  market: { src: '/images/logos/tradecare-market-mark.png', width: 107, height: 118 },
};

/** Full product logos for the product pages. */
export const PRODUCT_LOGOS: Partial<Record<string, Logo>> = {
  academy: { src: '/images/logos/tradecare-academy.png', width: 1400, height: 392 },
  zaosafi: { src: '/images/logos/zao-safi.png', width: 900, height: 459 },
  farmdatapod: { src: '/images/logos/farm-data-pod.png', width: 600, height: 608 },
  tcert: { src: '/images/logos/t-cert-wordmark.png', width: 659, height: 138 },
  market: { src: '/images/logos/tradecare-market-mark.png', width: 107, height: 118 },
};
