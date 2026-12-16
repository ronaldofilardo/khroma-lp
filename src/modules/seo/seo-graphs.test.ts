import { describe, expect, it } from 'vitest';
import { FAQ_CONSUMER_ENTRIES } from '@/content/consumer-faq-table-content';
import { HOW_IT_WORKS_CONSUMER } from '@/content/consumer-hero-content';
import { FAQ_B2B_ENTRIES } from '@/content/faq-b2b-content';
import { FAQ_GESTOR_ENTRIES, HOW_IT_WORKS_GESTOR } from '@/content/gestor-content';
import { HOME_FAQ_ENTRIES } from '@/content/home-faq-content';
import { HOW_IT_WORKS_B2B } from '@/content/how-it-works-b2b-content';
import { buildGestorJsonLdGraph } from './graph-gestor-builder';
import { buildHomeHubGraph } from './graph-home-builder';
import { buildB2bJsonLdGraph } from './graph-b2b-builder';
import {
  buildHardwareGraph,
  buildKnowledgeDocGraph,
  buildKnowledgeHubGraph,
  buildServicesGraph,
} from './graph-catalog-builder';
import { buildConsumerJsonLdGraph } from './graph-consumer-builder';
import { buildParceirosGraph, buildSolucoesGraph } from './graph-orbital-solutions-builders';

describe('seo-graphs', () => {
  it('constroi @graph da Home Hub com FAQPage institucional sincronizada', () => {
    const graph = buildHomeHubGraph(HOME_FAQ_ENTRIES);
    const nodeTypes = graph['@graph'].map((node) => node['@type']);
    expect(nodeTypes).toEqual(['Organization', 'WebSite', 'WebPage', 'DefinedTermSet', 'FAQPage']);
  });

  it('constroi @graph de /para-gestores com BreadcrumbList, HowTo e 4 FAQs', () => {
    const graph = buildGestorJsonLdGraph(FAQ_GESTOR_ENTRIES, HOW_IT_WORKS_GESTOR);
    const nodeTypes = graph['@graph'].map((node) => node['@type']);
    const faqNode = graph['@graph'].find((node) => node['@type'] === 'FAQPage') as Record<string, unknown>;
    expect(nodeTypes).toEqual(['Organization', 'WebSite', 'WebPage', 'Service', 'BreadcrumbList', 'HowTo', 'FAQPage']);
    expect(faqNode.mainEntity as unknown[]).toHaveLength(4);
  });

  it('constroi @graph de /para-integradores sem SoftwareApplication e sem Review ficticio', () => {
    const graph = buildB2bJsonLdGraph(FAQ_B2B_ENTRIES, HOW_IT_WORKS_B2B);
    const nodeTypes = graph['@graph'].map((node) => node['@type']);
    const serialized = JSON.stringify(graph);

    expect(nodeTypes).toEqual([
      'Organization', 'WebSite', 'WebPage',
      'BreadcrumbList', 'DefinedTermSet', 'HowTo', 'FAQPage',
    ]);
    expect(serialized).not.toContain('AggregateRating');
    expect(serialized).not.toContain('"Review"');
  });

  it('constroi @graph de /parceiros (ORBITAL) com CRM e offers e /solucoes (KHROMA ONE)', () => {
    const parceirosGraph = buildParceirosGraph();
    const solucoesGraph = buildSolucoesGraph();
    const softwareNode = parceirosGraph['@graph'].find((node) => node['@type'] === 'SoftwareApplication') as Record<string, unknown>;

    expect(softwareNode.name).toBe('CRM KHROMA (Pacote ORBITAL)');
    expect(softwareNode.offers).toBeDefined();
    expect(solucoesGraph['@graph'].some((node) => node['@type'] === 'OfferCatalog')).toBe(true);
  });

  it('garante DefinedTermSet formal com name e 11 termos em objeto inDefinedTermSet', () => {
    const graph = buildB2bJsonLdGraph(FAQ_B2B_ENTRIES, HOW_IT_WORKS_B2B);
    const termSetNode = graph['@graph'].find((node) => node['@type'] === 'DefinedTermSet') as Record<string, unknown>;
    const terms = termSetNode.hasDefinedTerm as Record<string, unknown>[];

    expect(termSetNode.name).toBe('Glossário Técnico KHROMA & Co.');
    expect(terms).toHaveLength(11);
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

  it('constroi grafos de servicos, equipamentos, hub e TechArticle com FAQPage e sem datas fabricadas', () => {
    const servicesGraph = buildServicesGraph();
    const hardwareGraph = buildHardwareGraph();
    const hubGraph = buildKnowledgeHubGraph();
    const docGraph = buildKnowledgeDocGraph({
      slug: '7-catalogo-de-servicos-e-analiticos-ia',
      title: 'Catálogo de Serviços e Analíticos de IA',
      description: 'Resumo técnico.',
      faqs: [{ question: 'Pergunta de exemplo?', answer: 'Resposta objetiva de exemplo.' }],
    });
    const hardwareList = hardwareGraph['@graph'].find((node) => node['@type'] === 'ItemList') as Record<string, unknown>;
    const firstProduct = (hardwareList.itemListElement as Record<string, Record<string, unknown>>[])[0]?.['item'];
    const techArticle = docGraph['@graph'].find((node) => node['@type'] === 'TechArticle') as Record<string, unknown>;

    expect(servicesGraph['@graph'].some((node) => node['@type'] === 'OfferCatalog')).toBe(true);
    expect(firstProduct?.sku).toBeDefined();
    expect(firstProduct?.offers).toBeDefined();
    expect(hubGraph['@graph'].some((node) => node['@type'] === 'ItemList')).toBe(true);
    expect(docGraph['@graph'].some((node) => node['@type'] === 'WebPage')).toBe(true);
    expect(docGraph['@graph'].some((node) => node['@type'] === 'FAQPage')).toBe(true);
    expect(techArticle.author).toBeDefined();
    expect(techArticle.datePublished).toBeUndefined();
    expect(techArticle.dateModified).toBeUndefined();
  });
});
