'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const HEADER_NAV_LINKS = [
  { href: '/', label: 'Início' },
  { href: '/para-clientes', label: 'Clientes' },
  { href: '/parceiros', label: 'Parceiros' },
  { href: '/solucoes', label: 'Soluções' },
  { href: '/equipamentos', label: 'Equipamentos' },
] as const;

function isRouteActive(pathname: string, href: string): boolean {
  return href === '/' ? pathname === '/' : pathname.startsWith(href);
}

export function HeaderNavLinks() {
  const pathname = usePathname() ?? '/';

  return (
    <nav
      aria-label="Navegação principal"
      className="khroma-no-scrollbar order-3 -mx-1 flex w-full snap-x flex-nowrap items-center gap-4 overflow-x-auto px-1 pb-1 text-sm font-normal sm:gap-6 lg:order-2 lg:mx-0 lg:w-auto lg:overflow-visible lg:px-0 lg:pb-0"
    >
      {HEADER_NAV_LINKS.map((navLink) => {
        const isActive = isRouteActive(pathname, navLink.href);
        return (
          <Link
            key={navLink.href}
            href={navLink.href}
            aria-current={isActive ? 'page' : undefined}
            className="inline-flex min-h-[44px] snap-start cursor-pointer items-center whitespace-nowrap border-b px-1 transition-colors hover:text-white"
            style={{
              color: isActive ? 'var(--ink-inverse)' : 'var(--ink-inverse-muted)',
              borderColor: isActive ? 'var(--brand-gold)' : 'transparent',
              transitionDuration: 'var(--motion-duration-fast)',
            }}
          >
            {navLink.label}
          </Link>
        );
      })}
    </nav>
  );
}
