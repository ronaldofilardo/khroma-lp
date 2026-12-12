import { describe, expect, it } from 'vitest';
import { buildKnowledgeHubGraph, buildKnowledgeDocGraph, buildGlossaryGraph } from './graph-knowledge-builder';

const docMeta = {
  slug: '1-visao-geral-e-cadeia-hierarquica',
  title: 'Visão Geral e Cadeia Hierárquica KHROMA',
  description: 'Resumo do módulo.',
  faqs: [
    { question: 'Pergunta 1?', answer: 'Resposta 1.' },
    { question: 'Pergunta 2?', answer: 'Resposta 2.' },
  ],
};

function findNode(graph: { '@graph': Record<string, unknown>[] }, type: string) {
  return graph['@graph'].find((node: Record<string, unknown>) => node['@type'] === type);
}

describe('graph-knowledge-builder', () => {
  describe('buildKnowledgeHubGraph', () => {
    it('retorna grafo com CollectionPage e ItemList de 11 modulos', () => {
      const graph = buildKnowledgeHubGraph();
      expect(graph['@context']).toBe('https://schema.org');
      const nodeTypes = graph['@graph'].map((node: Record<string, unknown>) => node['@type']);
      expect(nodeTypes).toEqual(expect.arrayContaining(['Organization', 'WebSite', 'CollectionPage', 'ItemList']));
      const itemList = findNode(graph, 'ItemList');
      expect(itemList).toBeDefined();
      expect((itemList?.itemListElement as unknown[])?.length).toBe(11);
    });

    it('inclui breadcrumb com rota /conhecimento', () => {
      const graph = buildKnowledgeHubGraph();
      const breadcrumb = findNode(graph, 'BreadcrumbList');
      const elements = breadcrumb?.itemListElement as Record<string, unknown>[] | undefined;
      expect(elements?.[0]?.name).toBe('KHROMA & Co.');
      expect(elements?.[1]?.name).toBe('Base de Conhecimento');
    });
  });

  describe('buildKnowledgeDocGraph', () => {
    it('retorna grafo com WebPage, TechArticle, FAQPage e BreadcrumbList', () => {
      const graph = buildKnowledgeDocGraph(docMeta);
      const nodeTypes = graph['@graph'].map((node: Record<string, unknown>) => node['@type']);
      expect(nodeTypes).toEqual(
        expect.arrayContaining(['Organization', 'WebSite', 'WebPage', 'TechArticle', 'FAQPage', 'BreadcrumbList']),
      );
    });

    it('TechArticle nao tem datePublished nem dateModified quando nao fornecido', () => {
      const graph = buildKnowledgeDocGraph({ ...docMeta, dateModified: undefined });
      const techArticle = findNode(graph, 'TechArticle');
      expect(techArticle?.datePublished).toBeUndefined();
      expect(techArticle?.dateModified).toBeUndefined();
    });

    it('inclui datePublished e dateModified quando fornecido', () => {
      const graph = buildKnowledgeDocGraph({ ...docMeta, dateModified: '2026-01-15' });
      const techArticle = findNode(graph, 'TechArticle');
      expect(techArticle?.datePublished).toBe('2026-01-15');
      expect(techArticle?.dateModified).toBe('2026-01-15');
    });

    it('FAQPage contem as perguntas e respostas fornecidas', () => {
      const graph = buildKnowledgeDocGraph(docMeta);
      const faqPage = findNode(graph, 'FAQPage');
      const questions = faqPage?.mainEntity as Record<string, unknown>[] | undefined;
      expect(questions).toHaveLength(2);
      const firstQuestion = questions?.[0];
      const acceptedAnswer = firstQuestion?.acceptedAnswer as Record<string, unknown> | undefined;
      expect(firstQuestion?.name).toBe('Pergunta 1?');
      expect(acceptedAnswer?.text).toBe('Resposta 1.');
    });

    it('nao inclui FAQPage quando faqs vazio ou undefined', () => {
      const graph1 = buildKnowledgeDocGraph({ ...docMeta, faqs: [] });
      const graph2 = buildKnowledgeDocGraph({ ...docMeta, faqs: undefined });
      const nodeTypes1 = graph1['@graph'].map((node: Record<string, unknown>) => node['@type']);
      const nodeTypes2 = graph2['@graph'].map((node: Record<string, unknown>) => node['@type']);
      expect(nodeTypes1).not.toContain('FAQPage');
      expect(nodeTypes2).not.toContain('FAQPage');
    });

    it('breadcrumb tem 3 niveis: Home, Base de Conhecimento, Titulo do documento', () => {
      const graph = buildKnowledgeDocGraph(docMeta);
      const breadcrumb = findNode(graph, 'BreadcrumbList');
      const elements = (breadcrumb?.itemListElement as Record<string, unknown>[] | undefined) ?? [];
      expect(elements).toHaveLength(3);
      const first = elements[0] as Record<string, unknown> | undefined;
      const second = elements[1] as Record<string, unknown> | undefined;
      const third = elements[2] as Record<string, unknown> | undefined;
      expect(first?.name).toBe('KHROMA & Co.');
      expect(second?.name).toBe('Base de Conhecimento');
      expect(third?.name).toBe(docMeta.title);
    });

    it('TechArticle tem author e publisher como Organization', () => {
      const graph = buildKnowledgeDocGraph(docMeta);
      const techArticle = findNode(graph, 'TechArticle');
      expect((techArticle?.author as Record<string, unknown>)?.['@id']).toBeDefined();
      expect((techArticle?.publisher as Record<string, unknown>)?.['@id']).toBeDefined();
    });
  });

  describe('buildGlossaryGraph', () => {
    it('retorna grafo com DefinedTermSet', () => {
      const graph = buildGlossaryGraph();
      const nodeTypes = graph['@graph'].map((node: Record<string, unknown>) => node['@type']);
      expect(nodeTypes).toEqual(
        expect.arrayContaining(['Organization', 'WebSite', 'WebPage', 'DefinedTermSet', 'BreadcrumbList']),
      );
    });

    it('breadcrumb tem rota /glossario', () => {
      const graph = buildGlossaryGraph();
      const breadcrumb = findNode(graph, 'BreadcrumbList');
      const elements = breadcrumb?.itemListElement as Record<string, unknown>[] | undefined;
      expect(elements?.[1]?.name).toBe('Glossário Técnico');
    });
  });
});