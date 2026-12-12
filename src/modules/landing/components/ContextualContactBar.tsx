'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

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
    <div
      aria-label="Atalho permanente de contato"
      className="fixed bottom-4 right-4 z-30"
    >
      <Link
        href={contactTarget.href}
        className="inline-flex items-center justify-center border px-5 py-3 text-sm font-semibold shadow-md transition-opacity hover:opacity-90"
        style={{
          backgroundColor: 'var(--surface-accent)',
          color: 'var(--ink-inverse)',
          borderColor: 'var(--border-strong)',
          borderRadius: 'var(--radius-sm)',
          transitionDuration: 'var(--motion-duration-fast)',
          transitionTimingFunction: 'var(--motion-ease-out)',
        }}
      >
        {contactTarget.label}
      </Link>
    </div>
  );
}
