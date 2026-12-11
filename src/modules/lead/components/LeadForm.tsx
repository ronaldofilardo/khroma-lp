'use client';

import type { FormEvent } from 'react';
import type {
  LeadAudienceProfile,
  PartnerInterestProfile,
} from '../domain/lead-schema-rules';
import { useLeadForm } from '../hooks/use-lead-form';
import { LeadFormFields } from './LeadFormFields';

interface LeadFormProps {
  audienceProfile: LeadAudienceProfile;
  defaultPartnerProfile?: PartnerInterestProfile;
  submitLabel: string;
  trustNote: string;
}

export function LeadForm({
  audienceProfile,
  defaultPartnerProfile,
  submitLabel,
  trustNote,
}: LeadFormProps) {
  const { values, formState, updateField, handleFormSubmit } = useLeadForm(
    audienceProfile,
    undefined,
    defaultPartnerProfile,
  );
  const isLoading = formState.status === 'loading';

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void handleFormSubmit();
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-5 border p-6"
      style={{
        backgroundColor: 'var(--surface-card)',
        borderColor: 'var(--border-subtle)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <LeadFormFields
        audienceProfile={audienceProfile}
        values={values}
        fieldErrors={formState.fieldErrors}
        onChange={updateField}
      />

      <div className="space-y-2">
        <button
          type="submit"
          disabled={isLoading}
          aria-busy={isLoading}
          className="w-full cursor-pointer px-5 py-3 text-base font-semibold transition-opacity hover:opacity-90 disabled:opacity-60"
          style={{
            backgroundColor: 'var(--surface-accent)',
            color: 'var(--ink-inverse)',
            borderRadius: 'var(--radius-sm)',
            transitionDuration: 'var(--motion-duration-fast)',
          }}
        >
          {isLoading ? 'Enviando solicitação...' : submitLabel}
        </button>
        <p className="text-center text-xs" style={{ color: 'var(--ink-secondary)' }}>
          {trustNote}
        </p>
      </div>

      {formState.status === 'error' ? (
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
      ) : null}

      {formState.status === 'success' ? (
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
      ) : null}
    </form>
  );
}
