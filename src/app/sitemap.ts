import type { MetadataRoute } from 'next';
import { ECOSYSTEM_PATH, SITE_URL, ecosystemList, projectList } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = [
    '/', '/about', ECOSYSTEM_PATH, '/projects', '/founder', '/team', '/contact', '/privacy', '/terms', '/cookies',
    ...ecosystemList.map((d) => d.href),
    ...projectList.map((p) => p.href),
  ];
  return paths.map((p) => ({
    url: `${SITE_URL}${p === '/' ? '' : p}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: p === '/' ? 1 : 0.7,
  }));
}
