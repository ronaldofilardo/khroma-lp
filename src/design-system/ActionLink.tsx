import Link from 'next/link';
import type { ReactNode } from 'react';

type ActionVariant = 'primary' | 'secondary';

interface ActionLinkProps {
  href: string;
  variant?: ActionVariant;
  children: ReactNode;
}

export function ActionLink({ href, variant = 'primary', children }: ActionLinkProps) {
  const isPrimary = variant === 'primary';

  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center border px-5 py-3 font-semibold transition-opacity hover:opacity-90"
      style={{
        backgroundColor: isPrimary ? 'var(--surface-accent)' : 'var(--surface-canvas)',
        color: isPrimary ? 'var(--ink-inverse)' : 'var(--surface-accent)',
        borderColor: 'var(--border-strong)',
        borderRadius: 'var(--radius-sm)',
        transitionDuration: 'var(--motion-duration-fast)',
        transitionTimingFunction: 'var(--motion-ease-out)',
      }}
    >
      {children}
    </Link>
  );
}
