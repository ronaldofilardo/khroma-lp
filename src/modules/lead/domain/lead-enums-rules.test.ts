import { describe, expect, it } from 'vitest';
import {
  leadAudienceProfileSchema,
  partnerInterestProfileSchema,
  consumerUnitTypeSchema,
  leadFormVariantSchema,
  hasValidBrazilianPhoneDigits,
  hasValidTaxIdDigits,
} from './lead-enums-rules';

describe('lead-enums-rules', () => {
  describe('schemas de validacao', () => {
    it('leadAudienceProfileSchema aceita PARTNER_B2B e CONSUMER_CLIENT', () => {
      expect(leadAudienceProfileSchema.safeParse('PARTNER_B2B').success).toBe(true);
      expect(leadAudienceProfileSchema.safeParse('CONSUMER_CLIENT').success).toBe(true);
    });

    it('leadAudienceProfileSchema rejeita valores invalidos', () => {
      expect(leadAudienceProfileSchema.safeParse('INVALIDO').success).toBe(false);
      expect(leadAudienceProfileSchema.safeParse('').success).toBe(false);
    });

    it('partnerInterestProfileSchema aceita INTEGRADOR, GESTOR, DISTRIBUIDOR', () => {
      expect(partnerInterestProfileSchema.safeParse('INTEGRADOR').success).toBe(true);
      expect(partnerInterestProfileSchema.safeParse('GESTOR').success).toBe(true);
      expect(partnerInterestProfileSchema.safeParse('DISTRIBUIDOR').success).toBe(true);
    });

    it('partnerInterestProfileSchema rejeita valores invalidos', () => {
      expect(partnerInterestProfileSchema.safeParse('CLIENTE').success).toBe(false);
    });

    it('consumerUnitTypeSchema aceita todos os tipos validos', () => {
      const validTypes = [
        'CONDOMINIO', 'EMPRESA', 'INDUSTRIA', 'RESIDENCIA',
        'COMERCIO', 'PROPRIEDADE_RURAL',
      ];
      validTypes.forEach((type) => {
        expect(consumerUnitTypeSchema.safeParse(type).success).toBe(true);
      });
    });

    it('consumerUnitTypeSchema rejeita valores invalidos', () => {
      expect(consumerUnitTypeSchema.safeParse('INVALIDO').success).toBe(false);
    });

    it('leadFormVariantSchema aceita default, consumer, orbital', () => {
      expect(leadFormVariantSchema.safeParse('default').success).toBe(true);
      expect(leadFormVariantSchema.safeParse('consumer').success).toBe(true);
      expect(leadFormVariantSchema.safeParse('orbital').success).toBe(true);
    });

    it('leadFormVariantSchema rejeita valores invalidos', () => {
      expect(leadFormVariantSchema.safeParse('custom').success).toBe(false);
    });
  });

  describe('hasValidBrazilianPhoneDigits', () => {
    it('aceita telefones brasileiros validos (10-13 digitos)', () => {
      expect(hasValidBrazilianPhoneDigits('11999999999')).toBe(true);
      expect(hasValidBrazilianPhoneDigits('1199999999')).toBe(true);
      expect(hasValidBrazilianPhoneDigits('5511999999999')).toBe(true);
      expect(hasValidBrazilianPhoneDigits('(11) 99999-9999')).toBe(true);
      expect(hasValidBrazilianPhoneDigits('+55 11 99999-9999')).toBe(true);
    });

    it('rejeita telefones com poucos digitos', () => {
      expect(hasValidBrazilianPhoneDigits('123456789')).toBe(false);
      expect(hasValidBrazilianPhoneDigits('119999999')).toBe(false);
    });

    it('rejeita telefones com muitos digitos', () => {
      expect(hasValidBrazilianPhoneDigits('55119999999999')).toBe(false);
    });

    it('rejeita string vazia', () => {
      expect(hasValidBrazilianPhoneDigits('')).toBe(false);
    });
  });

  describe('hasValidTaxIdDigits', () => {
    it('aceita CPF valido (11 digitos)', () => {
      expect(hasValidTaxIdDigits('12345678901')).toBe(true);
      expect(hasValidTaxIdDigits('123.456.789-01')).toBe(true);
    });

    it('aceita CNPJ valido (14 digitos)', () => {
      expect(hasValidTaxIdDigits('12345678000199')).toBe(true);
      expect(hasValidTaxIdDigits('12.345.678/0001-99')).toBe(true);
    });

    it('rejeita CPF/CNPJ com tamanho invalido', () => {
      expect(hasValidTaxIdDigits('1234567890')).toBe(false);
      expect(hasValidTaxIdDigits('123456789012')).toBe(false);
      expect(hasValidTaxIdDigits('1234567890123')).toBe(false);
      expect(hasValidTaxIdDigits('123456789012345')).toBe(false);
    });

    it('rejeita string vazia', () => {
      expect(hasValidTaxIdDigits('')).toBe(false);
    });
  });
});