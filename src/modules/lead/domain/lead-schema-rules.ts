import { z } from 'zod';

export const leadAudienceProfileSchema = z.enum(['PARTNER_B2B', 'CONSUMER_CLIENT']);
export const partnerInterestProfileSchema = z.enum(['INTEGRADOR', 'GESTOR', 'DISTRIBUIDOR']);
export const consumerUnitTypeSchema = z.enum(['CONDOMINIO', 'EMPRESA', 'INDUSTRIA', 'RESIDENCIA']);

export type LeadAudienceProfile = z.infer<typeof leadAudienceProfileSchema>;
export type PartnerInterestProfile = z.infer<typeof partnerInterestProfileSchema>;
export type ConsumerUnitType = z.infer<typeof consumerUnitTypeSchema>;

function hasValidBrazilianPhoneDigits(rawPhone: string): boolean {
  const digitsOnly = rawPhone.replace(/\D/g, '');
  return digitsOnly.length >= 10 && digitsOnly.length <= 13;
}

export const leadSubmissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Informe seu nome completo (mínimo 2 caracteres).')
    .max(160, 'Nome deve ter no máximo 160 caracteres.'),
  email: z
    .string()
    .trim()
    .email('Informe um e-mail válido.')
    .max(254, 'E-mail deve ter no máximo 254 caracteres.'),
  phone: z
    .string()
    .trim()
    .max(20, 'Telefone deve ter no máximo 20 caracteres.')
    .refine(
      hasValidBrazilianPhoneDigits,
      'Informe o telefone com DDD válido (mínimo 10 dígitos).',
    ),
  audienceProfile: leadAudienceProfileSchema,
  partnerProfile: partnerInterestProfileSchema.optional(),
  consumerUnitType: consumerUnitTypeSchema.optional(),
  notes: z
    .string()
    .trim()
    .max(800, 'Observação deve ter no máximo 800 caracteres.')
    .optional()
    .default(''),
  lgpdAccepted: z.literal(true, {
    message: 'É necessário aceitar a Política de Privacidade.',
  }),
  companyWebsite: z.string().max(200).optional().default(''),
  sourcePage: z.string().trim().max(120).optional().default(''),
  utmSummary: z.string().trim().max(240).optional().default(''),
});

export type LeadSubmissionInput = z.infer<typeof leadSubmissionSchema>;
export type LeadSubmissionRawInput = z.input<typeof leadSubmissionSchema>;
