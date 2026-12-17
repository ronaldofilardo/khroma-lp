'use client';

import { useId } from 'react';
import type { LeadAudienceProfile, LeadFormVariant } from '../domain/lead-schema-rules';
import type { LeadFormValues } from '../hooks/use-lead-form';
import { LeadExtraFields } from './LeadExtraFields';
import { LeadTextField } from './LeadTextField';

interface LeadFormFieldsProps {
  audienceProfile: LeadAudienceProfile;
  formVariant: LeadFormVariant;
  values: LeadFormValues;
  fieldErrors: Record<string, string>;
  onChange: <Key extends keyof LeadFormValues>(field: Key, value: LeadFormValues[Key]) => void;
}

export function LeadFormFields({
  audienceProfile,
  formVariant,
  values,
  fieldErrors,
  onChange,
}: LeadFormFieldsProps) {
  const idPrefix = useId();
  return (
    <div className="space-y-4">
      <LeadTextField
        id={`${idPrefix}-name`}
        name="name"
        label="Nome completo"
        type="text"
        autoComplete="name"
        value={values.name}
        errorMessage={fieldErrors.name}
        onChange={(nextValue) => onChange('name', nextValue)}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <LeadTextField
          id={`${idPrefix}-email`}
          name="email"
          label={audienceProfile === 'CONSUMER_CLIENT' ? 'E-mail' : 'E-mail profissional'}
          type="email"
          autoComplete="email"
          value={values.email}
          errorMessage={fieldErrors.email}
          onChange={(nextValue) => onChange('email', nextValue)}
        />
        <LeadTextField
          id={`${idPrefix}-phone`}
          name="phone"
          label="WhatsApp ou telefone com DDD"
          type="tel"
          autoComplete="tel"
          placeholder="(11) 99999-9999"
          value={values.phone}
          errorMessage={fieldErrors.phone}
          onChange={(nextValue) => onChange('phone', nextValue)}
        />
      </div>
      <LeadExtraFields
        audienceProfile={audienceProfile}
        formVariant={formVariant}
        values={values}
        fieldErrors={fieldErrors}
        onChange={onChange}
      />
    </div>
  );
}
