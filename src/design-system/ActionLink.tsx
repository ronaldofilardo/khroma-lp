import Link from 'next/link';
import type { ReactNode } from 'react';
import { MagneticAction } from './MagneticAction';

type ActionVariant = 'primary' | 'secondary';
type ActionSurface = 'light' | 'dark';

interface ActionLinkProps {
  href: string;
  variant?: ActionVariant;
  surface?: ActionSurface;
  magnetic?: boolean;
  ariaLabel?: string;
  children: ReactNode;
}

function resolveActionColors(variant: ActionVariant, surface: ActionSurface) {
  if (variant === 'primary') {
    return {
      background: 'var(--gradient-brand-purple)',
      color: 'var(--ink-on-gradient)',
      borderColor: 'transparent',
    };
  }
  const borderToken = surface === 'dark' ? 'var(--border-obsidian)' : 'var(--border-subtle)';
  return {
    background: 'transparent',
    color: surface === 'dark' ? 'var(--ink-inverse)' : 'var(--ink-primary)',
    borderColor: borderToken,
  };
}

export function ActionLink({
  href,
  variant = 'primary',
  surface = 'light',
  magnetic = false,
  ariaLabel,
  children,
}: ActionLinkProps) {
  const palette = resolveActionColors(variant, surface);
  const linkElement = (
    <Link
      href={href}
      aria-label={ariaLabel}
      className="group inline-flex min-h-[44px] cursor-pointer items-center justify-center px-6 py-2.5 text-center text-sm font-semibold transition-transform hover:opacity-95 active:scale-[0.98]"
      style={{
        background: palette.background,
        color: palette.color,
        border: `var(--border-frame) solid ${palette.borderColor}`,
        borderRadius: 'var(--radius-pill)',
        transitionDuration: 'var(--motion-duration-fast)',
        transitionTimingFunction: 'var(--motion-ease-out)',
      }}
    >
      <span>{children}</span>
    </Link>
  );

  return magnetic ? <MagneticAction>{linkElement}</MagneticAction> : linkElement;
}
