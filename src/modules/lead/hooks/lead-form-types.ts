import type {
  ConsumerUnitType,
  LeadAudienceProfile,
  LeadFormVariant,
  LeadSubmissionRawInput,
  PartnerInterestProfile,
} from '../domain/lead-schema-rules';
import type { SubmitLeadActionResult } from '../server/submit-lead-action';

export type LeadFormStatus = 'idle' | 'loading' | 'error' | 'success';

export interface LeadFormValues {
  name: string;
  email: string;
  phone: string;
  partnerProfile: PartnerInterestProfile;
  consumerUnitType: ConsumerUnitType;
  organizationName: string;
  cityState: string;
  taxId: string;
  targetRegion: string;
  experienceSummary: string;
  notes: string;
  lgpdAccepted: boolean;
  companyWebsite: string;
}

export interface LeadFormState {
  status: LeadFormStatus;
  feedbackMessage: string;
  fieldErrors: Record<string, string>;
}

export type LeadActionExecutor = (
  payload: LeadSubmissionRawInput,
) => Promise<SubmitLeadActionResult>;

export function createInitialFormValues(
  defaultPartnerProfile: PartnerInterestProfile = 'INTEGRADOR',
): LeadFormValues {
  return {
    name: '',
    email: '',
    phone: '',
    partnerProfile: defaultPartnerProfile,
    consumerUnitType: 'CONDOMINIO',
    organizationName: '',
    cityState: '',
    taxId: '',
    targetRegion: '',
    experienceSummary: '',
    notes: '',
    lgpdAccepted: false,
    companyWebsite: '',
  };
}

export function buildLeadSubmissionInput(
  values: LeadFormValues,
  audienceProfile: LeadAudienceProfile,
  formVariant: LeadFormVariant,
  sourcePage: string,
  utmSummary: string,
): LeadSubmissionRawInput {
  return {
    name: values.name,
    email: values.email,
    phone: values.phone,
    audienceProfile,
    partnerProfile: audienceProfile === 'PARTNER_B2B' ? values.partnerProfile : undefined,
    consumerUnitType: audienceProfile === 'CONSUMER_CLIENT' ? values.consumerUnitType : undefined,
    formVariant,
    organizationName: values.organizationName,
    cityState: values.cityState,
    taxId: values.taxId,
    targetRegion: values.targetRegion,
    experienceSummary: values.experienceSummary,
    notes: values.notes,
    lgpdAccepted: values.lgpdAccepted as true,
    companyWebsite: values.companyWebsite,
    sourcePage,
    utmSummary,
  };
}
