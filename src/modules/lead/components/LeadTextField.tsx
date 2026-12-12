'use client';

interface LeadTextFieldProps {
  id: string;
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel';
  autoComplete: string;
  placeholder?: string;
  required?: boolean;
  value: string;
  errorMessage?: string;
  onChange: (nextValue: string) => void;
}

const fieldStyle = {
  backgroundColor: 'var(--surface-canvas)',
  color: 'var(--ink-primary)',
  borderColor: 'var(--border-subtle)',
  borderRadius: 'var(--radius-sm)',
};

export function LeadTextField({
  id,
  name,
  label,
  type,
  autoComplete,
  placeholder,
  required = true,
  value,
  errorMessage,
  onChange,
}: LeadTextFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium" style={{ color: 'var(--ink-primary)' }}>
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(errorMessage)}
        aria-describedby={errorMessage ? errorId : undefined}
        className="mt-1 w-full border px-3 py-2 text-base"
        style={fieldStyle}
      />
      {errorMessage ? (
        <p id={errorId} role="alert" className="mt-1 text-xs font-medium" style={{ color: 'var(--status-error-ink)' }}>
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}
