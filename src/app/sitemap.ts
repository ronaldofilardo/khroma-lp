import type { MetadataRoute } from 'next';
import { buildCanonicalUrl } from '@/lib/site-config';
import { getAllKnowledgeDocs } from '@/modules/knowledge/knowledge-loader';

const STATIC_SITEMAP_ROUTES: readonly {
  routePath: string;
  lastModified: string;
  changeFrequency: 'weekly' | 'monthly';
  priority: number;
}[] = [
  { routePath: '/', lastModified: '2026-12-11', changeFrequency: 'weekly', priority: 1 },
  { routePath: '/para-gestores', lastModified: '2026-12-11', changeFrequency: 'weekly', priority: 0.9 },
  { routePath: '/para-integradores', lastModified: '2026-12-11', changeFrequency: 'weekly', priority: 0.9 },
  { routePath: '/para-clientes', lastModified: '2026-12-11', changeFrequency: 'weekly', priority: 0.9 },
  { routePath: '/servicos', lastModified: '2026-12-11', changeFrequency: 'monthly', priority: 0.9 },
  { routePath: '/equipamentos', lastModified: '2026-12-11', changeFrequency: 'monthly', priority: 0.9 },
  { routePath: '/conhecimento', lastModified: '2026-12-11', changeFrequency: 'weekly', priority: 0.8 },
  { routePath: '/glossario', lastModified: '2026-12-11', changeFrequency: 'monthly', priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = STATIC_SITEMAP_ROUTES.map((routeEntry) => ({
    url: buildCanonicalUrl(routeEntry.routePath),
    lastModified: new Date(`${routeEntry.lastModified}T00:00:00.000Z`),
    changeFrequency: routeEntry.changeFrequency,
    priority: routeEntry.priority,
  }));

  const knowledgeEntries = getAllKnowledgeDocs().map((doc) => ({
    url: buildCanonicalUrl(`/conhecimento/${doc.slug}`),
    lastModified: doc.lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...knowledgeEntries];
}
