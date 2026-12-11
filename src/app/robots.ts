// Decisão documentada (2026-12-11): Preset 1 (Visibilidade Máxima GEO/AEO) em produção; bloqueio total em preview.
import type { MetadataRoute } from 'next';
import { buildCanonicalUrl, isPreviewStage } from '@/lib/site-config';

const AI_SEARCH_AGENTS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'Claude-SearchBot',
  'Claude-User',
  'ClaudeBot',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Applebot',
  'Google-Extended',
  'DeepSeekBot',
  'YouBot',
  'MistralAI-User',
  'TavilyBot',
  'Amazonbot',
];

const PARASITE_BOTS = ['Bytespider', 'MJ12bot', 'DotBot', 'Scrapy', 'img2dataset'];

export default function robots(): MetadataRoute.Robots {
  if (isPreviewStage()) {
    return {
      rules: [{ userAgent: '*', disallow: '/' }],
    };
  }

  const aiSearchRules = AI_SEARCH_AGENTS.map((agentName) => ({
    userAgent: agentName,
    allow: '/',
    disallow: '/api/',
  }));

  const blockedScraperRules = PARASITE_BOTS.map((botName) => ({
    userAgent: botName,
    disallow: '/',
  }));

  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/*.css$',
          '/*.js$',
          '/*.webp$',
          '/*.avif$',
          '/*.svg$',
          '/*.woff2$',
        ],
        disallow: '/api/',
      },
      { userAgent: 'Googlebot', allow: '/', disallow: '/api/' },
      { userAgent: 'Bingbot', allow: '/', disallow: '/api/', crawlDelay: 5 },
      ...aiSearchRules,
      { userAgent: 'SemrushBot', allow: '/', disallow: '/api/', crawlDelay: 10 },
      ...blockedScraperRules,
    ],
    sitemap: buildCanonicalUrl('/sitemap.xml'),
  };
}
