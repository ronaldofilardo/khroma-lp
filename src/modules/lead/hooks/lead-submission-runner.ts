'use client';

import type {
  LeadAudienceProfile,
  LeadFormVariant,
} from '../domain/lead-schema-rules';
import {
  buildLeadSubmissionInput,
  type LeadActionExecutor,
  type LeadFormState,
  type LeadFormValues,
} from './lead-form-types';
import { readBrowserLeadContext } from './lead-tracking';

export async function runLeadSubmission(
  values: LeadFormValues,
  audienceProfile: LeadAudienceProfile,
  executor: LeadActionExecutor,
  onStateChange: (nextState: LeadFormState) => void,
  formVariant: LeadFormVariant = 'default',
): Promise<boolean> {
  onStateChange({ status: 'loading', feedbackMessage: '', fieldErrors: {} });
  const browserContext = readBrowserLeadContext();
  const submissionPayload = buildLeadSubmissionInput(
    values,
    audienceProfile,
    formVariant,
    browserContext.sourcePage,
    browserContext.utmSummary,
  );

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
