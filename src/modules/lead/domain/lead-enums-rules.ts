import { z } from 'zod';

export const leadAudienceProfileSchema = z.enum(['PARTNER_B2B', 'CONSUMER_CLIENT']);
export const partnerInterestProfileSchema = z.enum(['INTEGRADOR', 'GESTOR', 'DISTRIBUIDOR']);
export const consumerUnitTypeSchema = z.enum([
  'CONDOMINIO',
  'EMPRESA',
  'INDUSTRIA',
  'RESIDENCIA',
  'COMERCIO',
  'PROPRIEDADE_RURAL',
]);
export const leadFormVariantSchema = z.enum(['default', 'consumer', 'orbital']);

export type LeadAudienceProfile = z.infer<typeof leadAudienceProfileSchema>;
export type PartnerInterestProfile = z.infer<typeof partnerInterestProfileSchema>;
export type ConsumerUnitType = z.infer<typeof consumerUnitTypeSchema>;
export type LeadFormVariant = z.infer<typeof leadFormVariantSchema>;

export function hasValidBrazilianPhoneDigits(rawPhone: string): boolean {
  const digitsOnly = rawPhone.replace(/\D/g, '');
  return digitsOnly.length >= 10 && digitsOnly.length <= 13;
}

export function hasValidTaxIdDigits(rawTaxId: string): boolean {
  const digitsOnly = rawTaxId.replace(/\D/g, '');
  return digitsOnly.length === 11 || digitsOnly.length === 14;
}
