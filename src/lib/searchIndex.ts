import { ECOSYSTEM_PATH, PRODUCT_SITES, ecosystemList, projectList } from './site';

export type SearchEntry = { title: string; description: string; href: string; group: 'Pages' | 'Products' | 'Product websites' | 'Impact'; external?: boolean };

/** Client-side search index over the site's pages, products and case studies. */
export const SEARCH_INDEX: SearchEntry[] = [
  { group: 'Pages', title: 'Home', href: '/', description: 'One company. The whole chain. The Tradecare Control Tower and its five products.' },
  { group: 'Pages', title: 'About Tradecare Africa', href: '/about', description: 'Mission, vision, core values, programme and research experience, partners.' },
  { group: 'Pages', title: 'Partners', href: '/about#partners', description: 'React Cert Africa, IDH, Embassy of the Netherlands, Fresh Produce Exporters Association, Jungle Nuts, Wageningen, Meru, Carrefour, QuickMart.' },
  { group: 'Pages', title: 'Service Ecosystem', href: ECOSYSTEM_PATH, description: 'Train, produce, digitise, assure, connect: the five Tradecare products.' },
  { group: 'Pages', title: 'Impact', href: '/projects', description: 'Programmes and case studies.' },
  { group: 'Pages', title: 'Founder', href: '/founder', description: 'Joyce Wambui Gema, founder and CEO.' },
  { group: 'Pages', title: 'Team', href: '/team', description: 'Leadership and people.' },
  { group: 'Pages', title: 'Contact', href: '/contact', description: 'Talk to us: email, phone, office location and inquiry form.' },
  { group: 'Pages', title: 'Privacy', href: '/privacy', description: 'Privacy policy.' },
  { group: 'Pages', title: 'Terms', href: '/terms', description: 'Terms of use.' },
  { group: 'Pages', title: 'Cookies', href: '/cookies', description: 'Cookie policy.' },
  ...ecosystemList.map((d) => ({ group: 'Products' as const, title: d.name, href: d.href, description: `${d.verb}: ${d.shortDesc}` })),
  ...PRODUCT_SITES.map((p) => ({ group: 'Product websites' as const, title: `${p.name} website`, href: p.url, description: p.oneLiner, external: true })),
  ...projectList.map((p) => ({ group: 'Impact' as const, title: p.title, href: p.href, description: p.summary })),
];

export function searchSite(query: string): SearchEntry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return SEARCH_INDEX
    .map((e) => {
      const title = e.title.toLowerCase();
      const hay = `${title} ${e.description.toLowerCase()}`;
      if (!words.every((w) => hay.includes(w))) return null;
      const score = words.reduce((n, w) => n + (title.includes(w) ? 2 : 1), 0);
      return { e, score };
    })
    .filter((x): x is { e: SearchEntry; score: number } => x !== null)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.e)
    .slice(0, 12);
}
