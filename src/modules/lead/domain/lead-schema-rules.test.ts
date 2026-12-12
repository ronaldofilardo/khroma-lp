import { describe, expect, it } from 'vitest';
import {
  buildCrmLeadPayload,
  isHoneypotTriggered,
} from './lead-payload-rules';
import { leadSubmissionSchema } from './lead-schema-rules';

const validPartnerInput = {
  name: 'Carlos Henrique',
  email: 'carlos@integradora.com.br',
  phone: '(11) 98765-4321',
  audienceProfile: 'PARTNER_B2B' as const,
  partnerProfile: 'GESTOR' as const,
  notes: 'Campinas/SP',
  lgpdAccepted: true as const,
  companyWebsite: '',
};

describe('lead-schema-rules e lead-payload-rules', () => {
  it('aceita submissao B2B valida com DDD e LGPD aceita', () => {
    expect(leadSubmissionSchema.safeParse(validPartnerInput).success).toBe(true);
  });

  it('rejeita telefone sem DDD com menos de 10 digitos', () => {
    expect(leadSubmissionSchema.safeParse({ ...validPartnerInput, phone: '98765-432' }).success).toBe(false);
  });

  it('rejeita submissao sem aceite da Politica de Privacidade', () => {
    expect(leadSubmissionSchema.safeParse({ ...validPartnerInput, lgpdAccepted: false }).success).toBe(false);
  });

  it('monta payload canonico com origin LANDING_EXTERNAL, perfil, LGPD e rastreio', () => {
    const parsed = leadSubmissionSchema.parse({
      ...validPartnerInput,
      sourcePage: '/para-gestores',
      utmSummary: 'utm_source=google&utm_medium=cpc',
    });
    const payload = buildCrmLeadPayload(parsed);

    expect(payload.origin).toBe('LANDING_EXTERNAL');
    expect(payload.message).toBe(
      '[Perfil: Parceiro B2B - GESTOR] [LGPD: aceito] [Origem: /para-gestores] [UTM: utm_source=google&utm_medium=cpc] Campinas/SP',
    );
  });

  it('detecta honeypot preenchido e ignora campo vazio', () => {
    expect(isHoneypotTriggered('https://spam.example')).toBe(true);
    expect(isHoneypotTriggered('   ')).toBe(false);
  });

  it.each(['CONDOMINIO', 'EMPRESA', 'INDUSTRIA', 'RESIDENCIA', 'COMERCIO', 'PROPRIEDADE_RURAL'] as const)(
    'aceita cliente final com segmento %s e exige cidade/estado na variante consumer',
    (consumerUnitType) => {
      const parsed = leadSubmissionSchema.parse({
        ...validPartnerInput,
        audienceProfile: 'CONSUMER_CLIENT',
        partnerProfile: undefined,
        consumerUnitType,
        formVariant: 'consumer',
        cityState: 'Curitiba/PR',
      });
      const payload = buildCrmLeadPayload(parsed);

      expect(payload.origin).toBe('LANDING_EXTERNAL');
      expect(payload.message).toContain(`[Perfil: Cliente Final - ${consumerUnitType}]`);
      expect(payload.message).toContain('[Loc: Curitiba/PR]');
    },
  );

  it('valida campos obrigatorios de ORBITAL e limita message do CRM a 1000 caracteres', () => {
    expect(
      leadSubmissionSchema.safeParse({ ...validPartnerInput, formVariant: 'orbital' }).success,
    ).toBe(false);

    const parsedOrbital = leadSubmissionSchema.parse({
      ...validPartnerInput,
      formVariant: 'orbital',
      organizationName: 'Grupo Regional Paulista Ltda',
      cityState: 'Campinas/SP',
      taxId: '12.345.678/0001-90',
      targetRegion: 'Interior de SP',
      experienceSummary: '8 anos em seguranca eletronica',
      sourcePage: '/parceiros',
      utmSummary: 'utm_source=linkedin&utm_campaign=orbital_2026',
      notes: 'A'.repeat(450),
    });
    const payload = buildCrmLeadPayload(parsedOrbital);

    expect(payload.message.length).toBeLessThanOrEqual(1000);
    expect(payload.message).toContain('[Emp: Grupo Regional Paulista Ltda]');
    expect(payload.message).toContain('[Doc: 12.345.678/0001-90]');
  });
});
