import type {
  ConsumerUnitType,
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
    notes: '',
    lgpdAccepted: false,
    companyWebsite: '',
  };
}
