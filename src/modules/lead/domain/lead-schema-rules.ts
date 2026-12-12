import { z } from 'zod';
import {
  consumerUnitTypeSchema,
  hasValidBrazilianPhoneDigits,
  hasValidTaxIdDigits,
  leadAudienceProfileSchema,
  leadFormVariantSchema,
  partnerInterestProfileSchema,
} from './lead-enums-rules';

export * from './lead-enums-rules';

const optionalText = (maxLength: number) => z.string().trim().max(maxLength).optional().default('');

export const leadSubmissionSchema = z
  .object({
    name: z.string().trim().min(2, 'Informe seu nome completo (mínimo 2 caracteres).').max(160),
    email: z.string().trim().email('Informe um e-mail válido.').max(254),
    phone: z.string().trim().max(20).refine(hasValidBrazilianPhoneDigits, 'Informe o telefone com DDD válido (mínimo 10 dígitos).'),
    audienceProfile: leadAudienceProfileSchema,
    partnerProfile: partnerInterestProfileSchema.optional(),
    consumerUnitType: consumerUnitTypeSchema.optional(),
    formVariant: leadFormVariantSchema.optional().default('default'),
    organizationName: optionalText(120),
    cityState: optionalText(80),
    taxId: optionalText(20),
    targetRegion: optionalText(80),
    experienceSummary: optionalText(120),
    notes: z.string().trim().max(450, 'Observação deve ter no máximo 450 caracteres.').optional().default(''),
    lgpdAccepted: z.literal(true, { message: 'É necessário aceitar a Política de Privacidade.' }),
    companyWebsite: z.string().max(200).optional().default(''),
    sourcePage: optionalText(120),
    utmSummary: optionalText(240),
  })
  .superRefine((submission, ctx) => {
    const needsCity = submission.formVariant === 'consumer' || submission.formVariant === 'orbital';
    if (needsCity && submission.cityState.length < 2) {
      ctx.addIssue({ code: 'custom', path: ['cityState'], message: 'Informe cidade e estado.' });
    }
    if (submission.formVariant === 'orbital' && submission.organizationName.length < 2) {
      ctx.addIssue({ code: 'custom', path: ['organizationName'], message: 'Informe a empresa ou razão social.' });
    }
    if (submission.formVariant === 'orbital' && !hasValidTaxIdDigits(submission.taxId)) {
      ctx.addIssue({ code: 'custom', path: ['taxId'], message: 'Informe um CPF ou CNPJ válido.' });
    }
  });

export type LeadSubmissionInput = z.infer<typeof leadSubmissionSchema>;
export type LeadSubmissionRawInput = z.input<typeof leadSubmissionSchema>;
