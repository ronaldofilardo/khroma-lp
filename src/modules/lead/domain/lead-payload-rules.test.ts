import { describe, expect, it } from 'vitest';
import {
  isHoneypotTriggered,
  buildProfilePrefix,
  buildMetadataTags,
  buildContextTags,
  buildCrmLeadPayload,
} from './lead-payload-rules';

const baseSubmission = {
  audienceProfile: 'CONSUMER_CLIENT' as const,
  name: 'João Silva',
  email: 'joao@exemplo.com',
  phone: '11999999999',
  partnerProfile: undefined,
  consumerUnitType: 'CONDOMINIO' as const,
  formVariant: 'consumer' as const,
  lgpdAccepted: true as const,
  companyWebsite: '',
  sourcePage: '/para-clientes',
  utmSummary: 'utm_source=google|utm_medium=cpc',
  organizationName: 'Condomínio Solar',
  cityState: 'São Paulo - SP',
  taxId: '12.345.678/0001-99',
  targetRegion: 'Grande São Paulo',
  experienceSummary: 'Síndico há 5 anos',
  notes: 'Interessado em portaria remota',
};
const partnerSubmission = { ...baseSubmission, audienceProfile: 'PARTNER_B2B' as const };

describe('lead-payload-rules - isHoneypotTriggered', () => {
  it.each([
    ['http://spam.com', true],
    ['   texto   ', true],
    [undefined, false],
    ['', false],
    ['   ', false],
  ])('retorna %p para %p', (input, expected) => expect(isHoneypotTriggered(input)).toBe(expected));
});

describe('lead-payload-rules - buildProfilePrefix', () => {
  it.each([
    [{ ...partnerSubmission, partnerProfile: 'INTEGRADOR' as const }, '[Perfil: Parceiro B2B - INTEGRADOR]'],
    [{ ...partnerSubmission, partnerProfile: 'GESTOR' as const }, '[Perfil: Parceiro B2B - GESTOR]'],
    [{ ...partnerSubmission, partnerProfile: undefined }, '[Perfil: Parceiro B2B - INTEGRADOR]'],
    [{ ...baseSubmission, consumerUnitType: 'EMPRESA' as const }, '[Perfil: Cliente Final - EMPRESA]'],
    [{ ...baseSubmission, consumerUnitType: undefined }, '[Perfil: Cliente Final]'],
  ])('retorna %p para submissao %p', (submission, expected) => expect(buildProfilePrefix(submission)).toBe(expected));
});

describe('lead-payload-rules - buildMetadataTags', () => {
  it('inclui tag LGPD e tags opcionais quando presentes', () => {
    const tags = buildMetadataTags(baseSubmission);
    expect(tags).toContain('[LGPD: aceito]');
    expect(tags).toContain('[Origem: /para-clientes]');
    expect(tags).toContain('[UTM: utm_source=google|utm_medium=cpc]');
  });
  it('inclui apenas LGPD quando campos opcionais ausentes', () => {
    expect(buildMetadataTags({ ...baseSubmission, sourcePage: '', utmSummary: '' })).toBe('[LGPD: aceito]');
  });
});

describe('lead-payload-rules - buildContextTags', () => {
  it('constrói tags de contexto filtrando campos vazios', () => {
    const tags = buildContextTags(baseSubmission);
    expect(tags).toContain('[Emp: Condomínio Solar]');
    expect(tags).toContain('[Loc: São Paulo - SP]');
    expect(tags).toContain('[Doc: 12.345.678/0001-99]');
    expect(tags).toContain('[Reg: Grande São Paulo]');
    expect(tags).toContain('[Exp: Síndico há 5 anos]');
  });
  it('exclui campos vazios ou so espacos', () => {
    const tags = buildContextTags({ ...baseSubmission, organizationName: '   ', cityState: '' });
    expect(tags).not.toContain('[Emp:');
    expect(tags).not.toContain('[Loc:');
    expect(tags).toContain('[Doc:');
    expect(tags).toContain('[Reg:');
    expect(tags).toContain('[Exp:');
  });
});

describe('lead-payload-rules - buildCrmLeadPayload', () => {
  it('constrói payload CRM completo com todos os segmentos', () => {
    const payload = buildCrmLeadPayload(baseSubmission);
    expect(payload.name).toBe('João Silva');
    expect(payload.email).toBe('joao@exemplo.com');
    expect(payload.phone).toBe('11999999999');
    expect(payload.origin).toBe('LANDING_EXTERNAL');
    expect(payload.message).toContain('[Perfil: Cliente Final - CONDOMINIO]');
    expect(payload.message).toContain('[LGPD: aceito]');
    expect(payload.message).toContain('[Origem: /para-clientes]');
    expect(payload.message).toContain('[UTM: utm_source=google|utm_medium=cpc]');
    expect(payload.message).toContain('[Emp: Condomínio Solar]');
    expect(payload.message).toContain('[Loc: São Paulo - SP]');
    expect(payload.message).toContain('[Doc: 12.345.678/0001-99]');
    expect(payload.message).toContain('[Reg: Grande São Paulo]');
    expect(payload.message).toContain('[Exp: Síndico há 5 anos]');
    expect(payload.message).toContain('Interessado em portaria remota');
  });
  it('trunca message para no maximo 1000 caracteres', () => {
    expect(buildCrmLeadPayload({ ...baseSubmission, notes: 'x'.repeat(2000) }).message.length).toBeLessThanOrEqual(1000);
  });
  it('remove espacos em branco dos campos principais', () => {
    const payload = buildCrmLeadPayload({ ...baseSubmission, name: '  João Silva  ', email: '  joao@exemplo.com  ', phone: '  11999999999  ' });
    expect(payload.name).toBe('João Silva');
    expect(payload.email).toBe('joao@exemplo.com');
    expect(payload.phone).toBe('11999999999');
  });
  it('filtra segmentos vazios da message', () => {
    const payload = buildCrmLeadPayload({ ...baseSubmission, sourcePage: '', utmSummary: '', organizationName: '', cityState: '', taxId: '', targetRegion: '', experienceSummary: '', notes: '' });
    expect(payload.message).toBe('[Perfil: Cliente Final - CONDOMINIO] [LGPD: aceito]');
  });
});