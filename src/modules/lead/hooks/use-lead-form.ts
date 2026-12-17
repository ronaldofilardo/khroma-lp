'use client';

import { useState } from 'react';
import type {
  LeadAudienceProfile,
  LeadFormVariant,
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
import { runLeadSubmission } from './lead-submission-runner';

export {
  createInitialFormValues,
  runLeadSubmission,
  type LeadActionExecutor,
  type LeadFormState,
  type LeadFormStatus,
  type LeadFormValues,
};

export function useLeadForm(
  audienceProfile: LeadAudienceProfile,
  executor: LeadActionExecutor = submitLeadAction,
  defaultPartnerProfile: PartnerInterestProfile = 'INTEGRADOR',
  formVariant: LeadFormVariant = 'default',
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
    setFormState((previous) => {
      if (!previous.fieldErrors[field]) return previous;
      const nextErrors = { ...previous.fieldErrors };
      delete nextErrors[field];
      return { ...previous, fieldErrors: nextErrors };
    });
  }

  async function handleFormSubmit() {
    if (formState.status === 'loading') return;
    const succeeded = await runLeadSubmission(
      values,
      audienceProfile,
      executor,
      setFormState,
      formVariant,
    );
    if (succeeded) {
      setValues(createInitialFormValues(defaultPartnerProfile));
    }
  }

  return { values, formState, updateField, handleFormSubmit };
}
