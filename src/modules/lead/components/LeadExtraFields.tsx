'use client';

import { useId } from 'react';
import type { LeadAudienceProfile, LeadFormVariant } from '../domain/lead-schema-rules';
import type { LeadFormValues } from '../hooks/use-lead-form';
import { LeadContextFields } from './LeadContextFields';
import { LeadLgpdCheckbox } from './LeadLgpdCheckbox';
import { LeadProfileSelect } from './LeadProfileSelect';

interface LeadExtraFieldsProps {
  audienceProfile: LeadAudienceProfile;
  formVariant: LeadFormVariant;
  values: LeadFormValues;
  fieldErrors: Record<string, string>;
  onChange: <Key extends keyof LeadFormValues>(field: Key, value: LeadFormValues[Key]) => void;
}

const controlStyle = {
  backgroundColor: 'var(--surface-canvas)',
  color: 'var(--ink-primary)',
  borderColor: 'var(--border-subtle)',
  borderRadius: 'var(--radius-sm)',
};

export function LeadExtraFields({
  audienceProfile,
  formVariant,
  values,
  fieldErrors,
  onChange,
}: LeadExtraFieldsProps) {
  const idPrefix = useId();
  const notesId = `${idPrefix}-notes`;
  const notesErrorId = `${idPrefix}-notes-error`;
  const notesLabel =
    formVariant === 'consumer' ? 'Breve descrição da necessidade (opcional)' : 'Observações (opcional)';
  const notesError = fieldErrors.notes;

  return (
    <>
      <LeadProfileSelect
        audienceProfile={audienceProfile}
        partnerProfile={values.partnerProfile}
        consumerUnitType={values.consumerUnitType}
        onChange={onChange}
      />
      <LeadContextFields
        formVariant={formVariant}
        values={values}
        fieldErrors={fieldErrors}
        onChange={onChange}
      />
      <div>
        <label htmlFor={notesId} className="block text-sm font-medium" style={{ color: 'var(--ink-primary)' }}>
          {notesLabel}
        </label>
        <textarea
          id={notesId}
          name="notes"
          rows={3}
          maxLength={450}
          value={values.notes}
          onChange={(event) => onChange('notes', event.target.value)}
          aria-invalid={Boolean(notesError)}
          aria-describedby={notesError ? notesErrorId : undefined}
          className="mt-1 w-full border px-3 py-2 text-base"
          style={{
            ...controlStyle,
            borderColor: notesError ? 'var(--status-error-border)' : 'var(--border-subtle)',
          }}
        />
        {notesError ? (
          <p id={notesErrorId} role="alert" className="mt-1 text-xs font-medium" style={{ color: 'var(--status-error-ink)' }}>
            {notesError}
          </p>
        ) : null}
      </div>
      <LeadLgpdCheckbox
        companyWebsite={values.companyWebsite}
        lgpdAccepted={values.lgpdAccepted}
        lgpdError={fieldErrors.lgpdAccepted}
        onChange={onChange}
      />
    </>
  );
}
