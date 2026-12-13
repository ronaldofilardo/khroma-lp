import fs from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { FAQ_CONSUMER_ENTRIES } from '@/content/consumer-faq-table-content';
import { HERO_CONSUMER_CONTENT, HOW_IT_WORKS_CONSUMER } from '@/content/consumer-hero-content';
import { FAQ_B2B_ENTRIES } from '@/content/faq-b2b-content';
import { FAQ_GESTOR_ENTRIES, HOW_IT_WORKS_GESTOR } from '@/content/gestor-content';
import { HOME_FAQ_ENTRIES } from '@/content/home-faq-content';
import { HERO_B2B_CONTENT } from '@/content/hero-b2b-content';
import { HOW_IT_WORKS_B2B } from '@/content/how-it-works-b2b-content';
import { KNOWLEDGE_MODULES } from '@/modules/knowledge/knowledge-registry';

const AEO_ANSWERS = [
  ...HOME_FAQ_ENTRIES.map((entry) => ({ label: entry.question, text: entry.answer })),
  ...FAQ_GESTOR_ENTRIES.map((entry) => ({ label: entry.question, text: entry.answer })),
  ...FAQ_B2B_ENTRIES.map((entry) => ({ label: entry.question, text: entry.answer })),
  ...FAQ_CONSUMER_ENTRIES.map((entry) => ({ label: entry.question, text: entry.answer })),
  { label: HOW_IT_WORKS_GESTOR.questionHeading, text: HOW_IT_WORKS_GESTOR.directAnswer },
  { label: HOW_IT_WORKS_B2B.questionHeading, text: HOW_IT_WORKS_B2B.directAnswer },
  { label: HOW_IT_WORKS_CONSUMER.questionHeading, text: HOW_IT_WORKS_CONSUMER.directAnswer },
];

const ROUTE_FILES = [
  'src/app/page.tsx',
  'src/app/para-clientes/page.tsx',
  'src/app/parceiros/page.tsx',
  'src/app/solucoes/page.tsx',
  'src/app/equipamentos/page.tsx',
  'src/app/para-gestores/page.tsx',
  'src/app/para-integradores/page.tsx',
  'src/app/servicos/page.tsx',
  'src/app/conhecimento/page.tsx',
  'src/app/glossario/page.tsx',
  'src/app/privacidade/page.tsx',
  'src/app/termos/page.tsx',
];

const REQUIRED_AI_BOTS = [
  'Googlebot', 'Bingbot', 'OAI-SearchBot', 'GPTBot', 'ClaudeBot',
  'anthropic-ai', 'Google-Extended', 'PerplexityBot', 'Amazonbot', 'SemrushBot',
];

describe('seo-compliance', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('robots.ts bloqueia indexacao quando NEXT_PUBLIC_SITE_STAGE=preview', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_STAGE', 'preview');
    expect(robots()).toEqual({ rules: [{ userAgent: '*', disallow: '/' }] });
  });

  it.each(REQUIRED_AI_BOTS)('robots.ts protege /api/ para o crawler %s', (botName) => {
    const rules = robots().rules as Array<Record<string, unknown>>;
    const botRule = rules.find((rule) => rule.userAgent === botName);
    expect(botRule?.allow).toBe('/');
    expect(botRule?.disallow).toBe('/api/');
  });

  it('robots.ts bloqueia scrapers parasitas e remove rotas inexistentes', () => {
    const robotsConfig = robots();
    const rules = robotsConfig.rules as Array<Record<string, unknown>>;
    const wildcardRule = rules.find((rule) => rule.userAgent === '*');
    const bytespiderRule = rules.find((rule) => rule.userAgent === 'Bytespider');

    expect(wildcardRule?.allow).not.toContain('/css/');
    expect(wildcardRule?.allow).not.toContain('/assets/');
    expect(bytespiderRule?.disallow).toBe('/');
    expect(robotsConfig.sitemap).toBe('https://www.khroma.com.br/sitemap.xml');
  });

  it('sitemap.ts lista as paginas principais, subpaginas e 11 modulos de conhecimento', () => {
    const urls = sitemap().map((entry) => entry.url);
    const expectedStatic = [
      'https://www.khroma.com.br', 'https://www.khroma.com.br/para-clientes', 'https://www.khroma.com.br/parceiros',
      'https://www.khroma.com.br/solucoes', 'https://www.khroma.com.br/equipamentos', 'https://www.khroma.com.br/para-gestores',
      'https://www.khroma.com.br/para-integradores', 'https://www.khroma.com.br/servicos',
      'https://www.khroma.com.br/conhecimento', 'https://www.khroma.com.br/glossario',
    ];
    const expectedKnowledge = KNOWLEDGE_MODULES.map((entry) => `https://www.khroma.com.br/conhecimento/${entry.slug}`);
    expect(urls).toEqual([...expectedStatic, ...expectedKnowledge]);
  });

  it.each(AEO_ANSWERS)('mantem resposta AEO entre 40 e 50 palavras: $label', ({ text }) => {
    const wordCount = text.trim().split(/\s+/).length;
    expect(wordCount).toBeGreaterThanOrEqual(40);
    expect(wordCount).toBeLessThanOrEqual(50);
  });

  it.each(ROUTE_FILES)('mantem meta title <= 60 e description <= 160 em %s', (relativePath) => {
    const source = fs.readFileSync(path.join(process.cwd(), relativePath), 'utf8');
    const titleMatch = source.match(/title:\s*'([^']+)'/);
    const descriptionMatch = source.match(/description:\s*\r?\n?\s*'([^']+)'/);
    expect(String(titleMatch?.[1]).length).toBeLessThanOrEqual(60);
    expect(String(descriptionMatch?.[1]).length).toBeLessThanOrEqual(160);
  });

  it('mantem copy de herois sem claims proibidos de zero imagem', () => {
    expect(HERO_B2B_CONTENT.subtitle).not.toMatch(/zero\s*imagem/i);
    expect(HERO_CONSUMER_CONTENT.headline).not.toMatch(/zero\s*imagem/i);
  });
});
