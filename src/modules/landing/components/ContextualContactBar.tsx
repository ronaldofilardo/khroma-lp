'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BackToTopButton } from './BackToTopButton';

interface ContactTarget {
  label: string;
  href: string;
}

function resolveContactTarget(pathname: string): ContactTarget {
  if (pathname.startsWith('/para-clientes')) {
    return { label: 'Solicitar atendimento', href: '/para-clientes#formulario' };
  }
  if (pathname.startsWith('/para-gestores')) {
    return { label: 'Quero ser Master', href: '#cadastro-gestor' };
  }
  if (pathname.startsWith('/para-integradores')) {
    return { label: 'Quero ser Integrador', href: '#cadastro-integrador' };
  }
  if (pathname.startsWith('/parceiros')) {
    return { label: 'Quero ser parceiro', href: '/parceiros#formulario' };
  }
  if (pathname.startsWith('/equipamentos')) {
    return { label: 'Falar com a área industrial', href: '/equipamentos#contato-industrial' };
  }
  if (pathname.startsWith('/solucoes') || pathname.startsWith('/servicos')) {
    return { label: 'Quero conhecer as soluções', href: '/para-clientes#formulario' };
  }
  return { label: 'Falar com a KHROMA', href: '/para-clientes#formulario' };
}

export function ContextualContactBar() {
  const pathname = usePathname() ?? '/';
  const contactTarget = resolveContactTarget(pathname);

  return (
    <aside
      aria-label="Atalho permanente de contato"
      className="fixed bottom-[max(0.875rem,env(safe-area-inset-bottom))] right-[max(0.75rem,env(safe-area-inset-right))] z-30 flex flex-col items-end gap-2"
    >
      <BackToTopButton />
      <Link
        href={contactTarget.href}
        className="group inline-flex min-h-[44px] cursor-pointer items-center justify-center px-4 py-2.5 text-center text-xs font-semibold transition-transform hover:opacity-95 active:scale-[0.98] sm:px-6 sm:text-sm"
        style={{
          backgroundColor: 'var(--surface-obsidian)',
          color: 'var(--ink-inverse)',
          border: 'var(--border-frame) solid var(--brand-violet)',
          borderRadius: 'var(--radius-pill)',
          transitionDuration: 'var(--motion-duration-fast)',
          transitionTimingFunction: 'var(--motion-ease-out)',
        }}
      >
        <span>{contactTarget.label}</span>
      </Link>
    </aside>
  );
}
