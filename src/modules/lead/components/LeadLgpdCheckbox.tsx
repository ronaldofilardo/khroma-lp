'use client';

import Link from 'next/link';
import type { LeadFormValues } from '../hooks/use-lead-form';

interface LeadLgpdCheckboxProps {
  companyWebsite: string;
  lgpdAccepted: boolean;
  lgpdError?: string;
  onChange: <Key extends keyof LeadFormValues>(field: Key, value: LeadFormValues[Key]) => void;
}

const errorBannerStyle = {
  backgroundColor: 'var(--status-error-bg)',
  borderColor: 'var(--status-error-border)',
  color: 'var(--status-error-ink)',
  borderRadius: 'var(--radius-sm)',
};

export function LeadLgpdCheckbox({
  companyWebsite,
  lgpdAccepted,
  lgpdError,
  onChange,
}: LeadLgpdCheckboxProps) {
  return (
    <>
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="lead-company-website">Site da empresa</label>
        <input
          id="lead-company-website"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="new-password"
          value={companyWebsite}
          onChange={(event) => onChange('companyWebsite', event.target.value)}
        />
      </div>

      <div className="flex items-start gap-2">
        <input
          id="lead-lgpd"
          name="lgpdAccepted"
          type="checkbox"
          checked={lgpdAccepted}
          onChange={(event) => onChange('lgpdAccepted', event.target.checked)}
          aria-invalid={Boolean(lgpdError)}
          aria-describedby={lgpdError ? 'lead-lgpd-error' : undefined}
          className="mt-1"
        />
        <label htmlFor="lead-lgpd" className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
          Concordo com o tratamento dos dados para contato comercial conforme a{' '}
          <Link href="/privacidade" className="underline" style={{ color: 'var(--surface-accent)' }}>
            Política de Privacidade
          </Link>
          .
        </label>
      </div>
      {lgpdError ? (
        <p id="lead-lgpd-error" role="alert" className="border px-3 py-2 text-xs font-medium" style={errorBannerStyle}>
          {lgpdError}
        </p>
      ) : null}
    </>
  );
}
