'use client';

import { useEffect, useRef } from 'react';
import type { FormEvent } from 'react';
import type {
  LeadAudienceProfile,
  LeadFormVariant,
  PartnerInterestProfile,
} from '../domain/lead-schema-rules';
import { useLeadForm } from '../hooks/use-lead-form';
import { LeadFormFields } from './LeadFormFields';
import { LeadFormStatus } from './LeadFormStatus';

interface LeadFormProps {
  audienceProfile: LeadAudienceProfile;
  defaultPartnerProfile?: PartnerInterestProfile;
  formVariant?: LeadFormVariant;
  submitLabel: string;
  trustNote: string;
}

export function LeadForm({
  audienceProfile,
  defaultPartnerProfile,
  formVariant = 'default',
  submitLabel,
  trustNote,
}: LeadFormProps) {
  const formRef = useRef<HTMLFormElement | null>(null);
  const { values, formState, updateField, handleFormSubmit } = useLeadForm(
    audienceProfile,
    undefined,
    defaultPartnerProfile,
    formVariant,
  );
  const isLoading = formState.status === 'loading';

  useEffect(() => {
    if (formState.status !== 'error' || Object.keys(formState.fieldErrors).length === 0) return;
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [formState.status, formState.fieldErrors]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void handleFormSubmit();
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="space-y-5 p-6"
      style={{
        backgroundColor: 'var(--surface-card)',
        border: 'var(--border-frame) solid var(--border-subtle)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <LeadFormFields
        audienceProfile={audienceProfile}
        formVariant={formVariant}
        values={values}
        fieldErrors={formState.fieldErrors}
        onChange={updateField}
      />

      <div className="space-y-2">
        <button
          type="submit"
          disabled={isLoading}
          aria-busy={isLoading}
          className="group inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center px-6 py-3 text-center text-base font-semibold transition-transform hover:opacity-95 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          style={{
            background: 'var(--gradient-brand-purple)',
            color: 'var(--ink-on-gradient)',
            borderRadius: 'var(--radius-pill)',
            transitionDuration: 'var(--motion-duration-fast)',
            transitionTimingFunction: 'var(--motion-ease-out)',
          }}
        >
          <span>{isLoading ? 'Enviando solicitação...' : submitLabel}</span>
        </button>
        <p className="text-center text-xs" style={{ color: 'var(--ink-secondary)' }}>
          {trustNote}
        </p>
      </div>

      <LeadFormStatus formState={formState} />
    </form>
  );
}
