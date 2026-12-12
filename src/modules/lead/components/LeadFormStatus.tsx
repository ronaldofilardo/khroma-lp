'use client';

import type { LeadFormState } from '../hooks/use-lead-form';

interface LeadFormStatusProps {
  formState: LeadFormState;
}

export function LeadFormStatus({ formState }: LeadFormStatusProps) {
  if (formState.status === 'error') {
    return (
      <p
        role="alert"
        className="border p-3 text-sm font-medium"
        style={{
          backgroundColor: 'var(--status-error-bg)',
          borderColor: 'var(--status-error-border)',
          color: 'var(--status-error-ink)',
          borderRadius: 'var(--radius-sm)',
        }}
      >
        {formState.feedbackMessage}
      </p>
    );
  }

  if (formState.status === 'success') {
    return (
      <p
        role="status"
        className="border p-3 text-sm font-medium"
        style={{
          backgroundColor: 'var(--status-success-bg)',
          borderColor: 'var(--status-success-border)',
          color: 'var(--status-success-ink)',
          borderRadius: 'var(--radius-sm)',
        }}
      >
        {formState.feedbackMessage}
      </p>
    );
  }

  return null;
}
