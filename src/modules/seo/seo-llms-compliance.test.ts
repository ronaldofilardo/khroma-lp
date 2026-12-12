import { describe, expect, it } from 'vitest';
import { HARDWARE_CATALOG_ENTRIES } from '@/content/hardware-catalog-content';
import { SERVICE_CATEGORIES } from '@/content/services-catalog-content';
import { SITE_CONFIG } from '@/lib/site-config';
import { buildLlmsFullContent } from './llms-full-builder';
import { buildLlmsSummaryContent } from './llms-summary-builder';

describe('seo-llms-compliance', () => {
  it('llms.txt e llms-full.txt separam os 3 publicos e protegem contra R$ e 24 meses isolado', () => {
    const llms = buildLlmsSummaryContent();
    const full = buildLlmsFullContent();
    const serviceCodes = SERVICE_CATEGORIES.flatMap((group) => group.entries.map((entry) => entry.code));
    const hardwareCodes = HARDWARE_CATALOG_ENTRIES.map((entry) => entry.code);

    expect(`${SITE_CONFIG.brandName} | ${SITE_CONFIG.tagline}`.length).toBeLessThanOrEqual(60);
    expect(llms).toContain('/parceiros');
    expect(llms).toContain('/solucoes');
    expect(llms).toContain('/para-gestores');
    expect(llms).toContain('/para-integradores');
    expect(llms).toContain('/para-clientes');
    expect(full).toContain('Separação dos 3 Públicos na Rede KHROMA');
    expect(full).toContain('Isolamento de Mídia no CRM');
    expect(serviceCodes.every((code) => full.includes(code))).toBe(true);
    expect(hardwareCodes.every((code) => full.includes(code))).toBe(true);
    expect(llms).not.toContain('R$');
    expect(full).not.toContain('R$');
    expect(llms).not.toContain('comodato de 24 meses');
    expect(full).not.toContain('comodato de 24 meses');
  });
});
