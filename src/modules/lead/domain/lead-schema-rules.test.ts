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
    const parsed = leadSubmissionSchema.safeParse(validPartnerInput);
    expect(parsed.success).toBe(true);
  });

  it('rejeita telefone sem DDD com menos de 10 digitos', () => {
    const parsed = leadSubmissionSchema.safeParse({
      ...validPartnerInput,
      phone: '98765-432',
    });
    expect(parsed.success).toBe(false);
  });

  it('rejeita submissao sem aceite da Politica de Privacidade', () => {
    const parsed = leadSubmissionSchema.safeParse({
      ...validPartnerInput,
      lgpdAccepted: false,
    });
    expect(parsed.success).toBe(false);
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

  it.each(['CONDOMINIO', 'EMPRESA', 'INDUSTRIA', 'RESIDENCIA'] as const)(
    'aceita cliente final com tipo de atendimento %s e monta payload CRM',
    (consumerUnitType) => {
      const parsed = leadSubmissionSchema.parse({
        ...validPartnerInput,
        audienceProfile: 'CONSUMER_CLIENT',
        partnerProfile: undefined,
        consumerUnitType,
      });
      const payload = buildCrmLeadPayload(parsed);

      expect(payload.origin).toBe('LANDING_EXTERNAL');
      expect(payload.message).toContain(`[Perfil: Cliente Final - ${consumerUnitType}]`);
    },
  );
});
