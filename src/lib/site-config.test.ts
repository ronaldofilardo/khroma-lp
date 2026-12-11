import { describe, expect, it } from 'vitest';
import { SITE_CONFIG, buildCanonicalUrl } from '@/lib/site-config';

describe('site-config', () => {
  it('mantem URL canonica sem barra final e locale pt-BR', () => {
    expect(SITE_CONFIG.canonicalUrl).toBe('https://khroma.com.br');
    expect(SITE_CONFIG.locale).toBe('pt-BR');
  });

  it('constroi URL canonica para rota raiz', () => {
    expect(buildCanonicalUrl('/')).toBe('https://khroma.com.br');
  });

  it('constroi URL canonica para rota com barra inicial', () => {
    expect(buildCanonicalUrl('/para-clientes')).toBe('https://khroma.com.br/para-clientes');
  });

  it('normaliza rota sem barra inicial', () => {
    expect(buildCanonicalUrl('privacidade')).toBe('https://khroma.com.br/privacidade');
  });

  it('mantem title padrao dentro de 60 caracteres e declara llmsUrl', () => {
    const defaultTitle = `${SITE_CONFIG.brandName} | ${SITE_CONFIG.tagline}`;
    expect(defaultTitle.length).toBeLessThanOrEqual(60);
    expect(SITE_CONFIG.llmsUrl).toBe('https://khroma.com.br/llms.txt');
  });
});
