'use client';

import { useState } from 'react';
import type {
  LeadAudienceProfile,
  LeadSubmissionRawInput,
  PartnerInterestProfile,
} from '../domain/lead-schema-rules';
import { submitLeadAction } from '../server/submit-lead-action';
import {
  createInitialFormValues,
  type LeadActionExecutor,
  type LeadFormState,
  type LeadFormStatus,
  type LeadFormValues,
} from './lead-form-types';
import { readBrowserLeadContext } from './lead-tracking';

export {
  createInitialFormValues,
  type LeadActionExecutor,
  type LeadFormState,
  type LeadFormStatus,
  type LeadFormValues,
};

export async function runLeadSubmission(
  values: LeadFormValues,
  audienceProfile: LeadAudienceProfile,
  executor: LeadActionExecutor,
  onStateChange: (nextState: LeadFormState) => void,
): Promise<boolean> {
  onStateChange({ status: 'loading', feedbackMessage: '', fieldErrors: {} });

  const browserContext = readBrowserLeadContext();

  const submissionPayload: LeadSubmissionRawInput = {
    name: values.name,
    email: values.email,
    phone: values.phone,
    audienceProfile,
    partnerProfile: audienceProfile === 'PARTNER_B2B' ? values.partnerProfile : undefined,
    consumerUnitType: audienceProfile === 'CONSUMER_CLIENT' ? values.consumerUnitType : undefined,
    notes: values.notes,
    lgpdAccepted: values.lgpdAccepted as true,
    companyWebsite: values.companyWebsite,
    sourcePage: browserContext.sourcePage,
    utmSummary: browserContext.utmSummary,
  };

  try {
    const result = await executor(submissionPayload);
    if (result.status === 'success') {
      onStateChange({ status: 'success', feedbackMessage: result.message, fieldErrors: {} });
      return true;
    }
    onStateChange({
      status: 'error',
      feedbackMessage: result.message,
      fieldErrors: result.fieldErrors ?? {},
    });
    return false;
  } catch {
    onStateChange({
      status: 'error',
      feedbackMessage: 'Falha de comunicação ao enviar. Tente novamente em instantes.',
      fieldErrors: {},
    });
    return false;
  }
}

export function useLeadForm(
  audienceProfile: LeadAudienceProfile,
  executor: LeadActionExecutor = submitLeadAction,
  defaultPartnerProfile: PartnerInterestProfile = 'INTEGRADOR',
) {
  const [values, setValues] = useState<LeadFormValues>(() =>
    createInitialFormValues(defaultPartnerProfile),
  );
  const [formState, setFormState] = useState<LeadFormState>({
    status: 'idle',
    feedbackMessage: '',
    fieldErrors: {},
  });

  function updateField<Key extends keyof LeadFormValues>(field: Key, value: LeadFormValues[Key]) {
    setValues((previous) => ({ ...previous, [field]: value }));
  }

  async function handleFormSubmit() {
    const succeeded = await runLeadSubmission(values, audienceProfile, executor, setFormState);
    if (succeeded) {
      setValues(createInitialFormValues(defaultPartnerProfile));
    }
  }

  return { values, formState, updateField, handleFormSubmit };
}
