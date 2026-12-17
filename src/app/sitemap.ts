import type { MetadataRoute } from 'next';
import { buildCanonicalUrl } from '@/lib/site-config';
import { getAllKnowledgeDocs } from '@/modules/knowledge/knowledge-loader';

const STATIC_SITEMAP_ROUTES: readonly {
  routePath: string;
  changeFrequency: 'weekly' | 'monthly';
  priority: number;
}[] = [
  { routePath: '/', changeFrequency: 'weekly', priority: 1 },
  { routePath: '/para-clientes', changeFrequency: 'weekly', priority: 0.9 },
  { routePath: '/parceiros', changeFrequency: 'weekly', priority: 0.9 },
  { routePath: '/solucoes', changeFrequency: 'weekly', priority: 0.9 },
  { routePath: '/equipamentos', changeFrequency: 'monthly', priority: 0.9 },
  { routePath: '/para-gestores', changeFrequency: 'weekly', priority: 0.8 },
  { routePath: '/para-integradores', changeFrequency: 'weekly', priority: 0.8 },
  { routePath: '/servicos', changeFrequency: 'monthly', priority: 0.8 },
  { routePath: '/conhecimento', changeFrequency: 'weekly', priority: 0.8 },
  { routePath: '/glossario', changeFrequency: 'monthly', priority: 0.7 },
];

const STATIC_LAST_MODIFIED = new Date('2026-12-16T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = STATIC_SITEMAP_ROUTES.map((routeEntry) => ({
    url: buildCanonicalUrl(routeEntry.routePath),
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: routeEntry.changeFrequency,
    priority: routeEntry.priority,
  }));

  const knowledgeEntries = getAllKnowledgeDocs().map((doc) => ({
    url: buildCanonicalUrl(`/conhecimento/${doc.slug}`),
    lastModified: doc.lastModified ?? STATIC_LAST_MODIFIED,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...knowledgeEntries];
}
