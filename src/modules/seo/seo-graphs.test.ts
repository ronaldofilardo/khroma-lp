import { describe, expect, it } from 'vitest';
import { FAQ_CONSUMER_ENTRIES } from '@/content/consumer-faq-table-content';
import { HOW_IT_WORKS_CONSUMER } from '@/content/consumer-hero-content';
import { FAQ_B2B_ENTRIES } from '@/content/faq-b2b-content';
import { FAQ_GESTOR_ENTRIES, HOW_IT_WORKS_GESTOR } from '@/content/gestor-content';
import { HOW_IT_WORKS_B2B } from '@/content/how-it-works-b2b-content';
import { buildGestorJsonLdGraph, buildHomeHubGraph } from './graph-audience-builders';
import { buildB2bJsonLdGraph } from './graph-b2b-builder';
import {
  buildHardwareGraph,
  buildKnowledgeDocGraph,
  buildServicesGraph,
} from './graph-catalog-builder';
import { buildConsumerJsonLdGraph } from './graph-consumer-builder';

describe('seo-graphs', () => {
  it('constroi @graph da Home Hub sem duplicar FAQPage nem HowTo das trilhas', () => {
    const graph = buildHomeHubGraph();
    const nodeTypes = graph['@graph'].map((node) => node['@type']);
    expect(nodeTypes).toEqual(['Organization', 'WebSite', 'WebPage', 'DefinedTermSet']);
  });

  it('constroi @graph de /para-gestores com BreadcrumbList, HowTo e 4 FAQs', () => {
    const graph = buildGestorJsonLdGraph(FAQ_GESTOR_ENTRIES, HOW_IT_WORKS_GESTOR);
    const nodeTypes = graph['@graph'].map((node) => node['@type']);
    const faqNode = graph['@graph'].find((node) => node['@type'] === 'FAQPage') as Record<string, unknown>;
    expect(nodeTypes).toEqual(['Organization', 'WebSite', 'WebPage', 'Service', 'BreadcrumbList', 'HowTo', 'FAQPage']);
    expect(faqNode.mainEntity as unknown[]).toHaveLength(4);
  });

  it('constroi @graph de /para-integradores completo com HowTo e sem Review ficticio', () => {
    const graph = buildB2bJsonLdGraph(FAQ_B2B_ENTRIES, HOW_IT_WORKS_B2B);
    const nodeTypes = graph['@graph'].map((node) => node['@type']);
    const orgNode = graph['@graph'].find((node) => node['@type'] === 'Organization');
    const softwareNode = graph['@graph'].find((node) => node['@type'] === 'SoftwareApplication');
    const serialized = JSON.stringify(graph);

    expect(nodeTypes).toEqual([
      'Organization', 'WebSite', 'WebPage', 'SoftwareApplication',
      'BreadcrumbList', 'DefinedTermSet', 'HowTo', 'FAQPage',
    ]);
    expect(orgNode?.logo).toBeDefined();
    expect(softwareNode?.publisher).toBeDefined();
    expect(softwareNode?.featureList).toBeDefined();
    expect(softwareNode?.provider).toBeUndefined();
    expect(serialized).not.toContain('AggregateRating');
    expect(serialized).not.toContain('"Review"');
  });

  it('garante DefinedTermSet formal com name e 7 termos em objeto inDefinedTermSet', () => {
    const graph = buildB2bJsonLdGraph(FAQ_B2B_ENTRIES, HOW_IT_WORKS_B2B);
    const termSetNode = graph['@graph'].find((node) => node['@type'] === 'DefinedTermSet') as Record<string, unknown>;
    const terms = termSetNode.hasDefinedTerm as Record<string, unknown>[];

    expect(termSetNode.name).toBe('Glossário Técnico Khroma');
    expect(terms).toHaveLength(7);
    expect(typeof terms[0]?.inDefinedTermSet).toBe('object');
  });

  it('constroi @graph de /para-clientes com BreadcrumbList, HowTo e 4 FAQs', () => {
    const graph = buildConsumerJsonLdGraph(FAQ_CONSUMER_ENTRIES, HOW_IT_WORKS_CONSUMER);
    const nodeTypes = graph['@graph'].map((node) => node['@type']);
    const faqNode = graph['@graph'].find((node) => node['@type'] === 'FAQPage') as Record<string, unknown>;

    expect(nodeTypes).toEqual([
      'Organization', 'WebSite', 'WebPage', 'Service', 'BreadcrumbList', 'HowTo', 'FAQPage',
    ]);
    expect(faqNode.mainEntity as unknown[]).toHaveLength(4);
  });

  it('constroi grafos de servicos, equipamentos e TechArticle com BreadcrumbList de 3 niveis', () => {
    const servicesGraph = buildServicesGraph();
    const hardwareGraph = buildHardwareGraph();
    const docGraph = buildKnowledgeDocGraph({
      slug: '7-catalogo-de-servicos-e-analiticos-ia',
      title: 'Catálogo de Serviços e Analíticos de IA',
      description: 'Resumo técnico.',
      dateModified: '2026-12-10T00:00:00.000Z',
    });
    const docCrumb = docGraph['@graph'].find((node) => node['@type'] === 'BreadcrumbList') as Record<string, unknown>;

    expect(servicesGraph['@graph'].some((node) => node['@type'] === 'OfferCatalog')).toBe(true);
    expect(hardwareGraph['@graph'].some((node) => node['@type'] === 'ItemList')).toBe(true);
    expect(docGraph['@graph'].some((node) => node['@type'] === 'TechArticle')).toBe(true);
    expect((docCrumb.itemListElement as unknown[]).length).toBe(3);
  });
});
