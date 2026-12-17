'use client';

import { useId } from 'react';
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
  const idPrefix = useId();
  const websiteId = `${idPrefix}-company-website`;
  const lgpdId = `${idPrefix}-lgpd`;
  const lgpdErrorId = `${idPrefix}-lgpd-error`;

  return (
    <>
      <div aria-hidden="true" className="sr-only">
        <label htmlFor={websiteId}>Site da empresa</label>
        <input
          id={websiteId}
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="new-password"
          value={companyWebsite}
          onChange={(event) => onChange('companyWebsite', event.target.value)}
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id={lgpdId}
          name="lgpdAccepted"
          type="checkbox"
          checked={lgpdAccepted}
          onChange={(event) => onChange('lgpdAccepted', event.target.checked)}
          aria-invalid={Boolean(lgpdError)}
          aria-describedby={lgpdError ? lgpdErrorId : undefined}
          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer"
          style={{ accentColor: 'var(--surface-accent)' }}
        />
        <label htmlFor={lgpdId} className="cursor-pointer text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          Concordo com o tratamento dos dados para contato comercial conforme a{' '}
          <Link href="/privacidade" className="underline" style={{ color: 'var(--ink-accent)' }}>
            Política de Privacidade
          </Link>
          .
        </label>
      </div>
      {lgpdError ? (
        <p id={lgpdErrorId} role="alert" className="border px-3 py-2 text-xs font-medium" style={errorBannerStyle}>
          {lgpdError}
        </p>
      ) : null}
    </>
  );
}
