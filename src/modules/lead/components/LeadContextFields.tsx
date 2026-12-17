'use client';

import { useId } from 'react';
import type { LeadFormVariant } from '../domain/lead-schema-rules';
import type { LeadFormValues } from '../hooks/use-lead-form';
import { LeadTextField } from './LeadTextField';

interface LeadContextFieldsProps {
  formVariant: LeadFormVariant;
  values: LeadFormValues;
  fieldErrors: Record<string, string>;
  onChange: <Key extends keyof LeadFormValues>(field: Key, value: LeadFormValues[Key]) => void;
}

export function LeadContextFields({
  formVariant,
  values,
  fieldErrors,
  onChange,
}: LeadContextFieldsProps) {
  const idPrefix = useId();
  if (formVariant === 'default') {
    return null;
  }

  const isOrbital = formVariant === 'orbital';

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <LeadTextField
          id={`${idPrefix}-organization`}
          name="organizationName"
          label={isOrbital ? 'Empresa ou razão social' : 'Empresa ou condomínio (opcional)'}
          type="text"
          autoComplete="organization"
          required={isOrbital}
          value={values.organizationName}
          errorMessage={fieldErrors.organizationName}
          onChange={(nextValue) => onChange('organizationName', nextValue)}
        />
        <LeadTextField
          id={`${idPrefix}-city-state`}
          name="cityState"
          label="Cidade e estado"
          type="text"
          autoComplete="address-level2"
          placeholder="Ex.: Campinas/SP"
          value={values.cityState}
          errorMessage={fieldErrors.cityState}
          onChange={(nextValue) => onChange('cityState', nextValue)}
        />
      </div>

      {isOrbital ? (
        <div className="grid gap-4 sm:grid-cols-3">
          <LeadTextField
            id={`${idPrefix}-tax-id`}
            name="taxId"
            label="CPF ou CNPJ"
            type="text"
            autoComplete="off"
            value={values.taxId}
            errorMessage={fieldErrors.taxId}
            onChange={(nextValue) => onChange('taxId', nextValue)}
          />
          <LeadTextField
            id={`${idPrefix}-target-region`}
            name="targetRegion"
            label="Região pretendida (opcional)"
            type="text"
            autoComplete="off"
            required={false}
            value={values.targetRegion}
            errorMessage={fieldErrors.targetRegion}
            onChange={(nextValue) => onChange('targetRegion', nextValue)}
          />
          <LeadTextField
            id={`${idPrefix}-experience`}
            name="experienceSummary"
            label="Experiência no setor (opcional)"
            type="text"
            autoComplete="off"
            required={false}
            value={values.experienceSummary}
            errorMessage={fieldErrors.experienceSummary}
            onChange={(nextValue) => onChange('experienceSummary', nextValue)}
          />
        </div>
      ) : null}
    </div>
  );
}
