import Link from 'next/link';
import { ActionLink, Container } from '@/design-system';
import { SITE_CONFIG } from '@/lib/site-config';

const HEADER_NAV_LINKS = [
  { href: '/', label: 'Início' },
  { href: '/para-clientes', label: 'Clientes' },
  { href: '/parceiros', label: 'Parceiros' },
  { href: '/solucoes', label: 'Soluções' },
  { href: '/equipamentos', label: 'Equipamentos' },
] as const;

export function SiteHeader() {
  return (
    <header
      className="sticky top-0 z-40 border-b shadow-xs backdrop-blur-sm"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--surface-canvas) 94%, transparent)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 lg:flex-nowrap lg:py-4">
          <Link
            href="/"
            className="order-1 text-xl font-bold tracking-tight"
            style={{ color: 'var(--ink-primary)' }}
          >
            {SITE_CONFIG.brandName}
          </Link>
          <nav
            aria-label="Navegação principal"
            className="order-3 flex w-full flex-nowrap items-center gap-4 overflow-x-auto pb-1 text-sm font-medium sm:gap-5 lg:order-2 lg:w-auto lg:overflow-visible lg:pb-0"
          >
            {HEADER_NAV_LINKS.map((navLink) => (
              <Link
                key={navLink.href}
                href={navLink.href}
                className="whitespace-nowrap"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {navLink.label}
              </Link>
            ))}
          </nav>
          <span className="order-2 shrink-0 whitespace-nowrap lg:order-3">
            <ActionLink href="/para-clientes#formulario" variant="primary">
              Falar com a KHROMA
            </ActionLink>
          </span>
        </div>
      </Container>
    </header>
  );
}
