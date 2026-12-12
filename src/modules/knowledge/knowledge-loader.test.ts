import { describe, expect, it } from 'vitest';
import { getAllKnowledgeDocs, getKnowledgeDocBySlug } from './knowledge-loader';
import { KNOWLEDGE_MODULES } from './knowledge-registry';

const MALICIOUS_SLUGS = ['../package', '..\\windows', 'UPPERCASE', 'a/b', 'unknown-slug'];
const INTERNAL_PRICES = ['R$ 29', 'R$ 39', 'R$ 239', 'R$ 300', 'R$ 850'];

describe('knowledge-loader', () => {
  it('carrega os 11 modulos sincronizados com o registro canonico', () => {
    const docs = getAllKnowledgeDocs();
    expect(docs).toHaveLength(11);
    expect(docs.map((doc) => doc.slug)).toEqual(KNOWLEDGE_MODULES.map((entry) => entry.slug));
  });

  it.each(MALICIOUS_SLUGS)('rejeita slug invalido ou path traversal: %s', (unsafeSlug) => {
    expect(getKnowledgeDocBySlug(unsafeSlug)).toBeNull();
  });

  it.each(KNOWLEDGE_MODULES.map((entry) => entry.slug))(
    'garante HTML sem H1 duplicado, sem links .md e sem precos de catalogo: %s',
    (slug) => {
      const doc = getKnowledgeDocBySlug(slug);
      expect(doc).not.toBeNull();
      const loaded = doc!;
      expect(loaded.html).not.toContain('<h1');
      expect(loaded.html).not.toContain('dateModified:');
      expect(loaded.html).not.toContain('.md"');
      expect(INTERNAL_PRICES.some((priceText) => loaded.html.includes(priceText))).toBe(false);
    },
  );

  it.each(KNOWLEDGE_MODULES.map((entry) => entry.slug))(
    'garante description completa <= 155 chars e FAQs extraidas: %s',
    (slug) => {
      const loaded = getKnowledgeDocBySlug(slug)!;
      expect(loaded.description.length).toBeLessThanOrEqual(155);
      expect(loaded.description.endsWith('…')).toBe(false);
      expect(loaded.faqs.length).toBeGreaterThanOrEqual(1);
    },
  );
});
