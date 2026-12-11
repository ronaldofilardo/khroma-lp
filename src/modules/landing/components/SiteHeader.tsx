import Link from 'next/link';
import { ActionLink, Container } from '@/design-system';
import { SITE_CONFIG } from '@/lib/site-config';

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
            <Link href="/para-gestores" className="whitespace-nowrap" style={{ color: 'var(--ink-secondary)' }}>
              Gestores
            </Link>
            <Link href="/para-integradores" className="whitespace-nowrap" style={{ color: 'var(--ink-secondary)' }}>
              Integradores
            </Link>
            <Link href="/para-clientes" className="whitespace-nowrap" style={{ color: 'var(--ink-secondary)' }}>
              Clientes
            </Link>
            <Link href="/servicos" className="whitespace-nowrap" style={{ color: 'var(--ink-secondary)' }}>
              Serviços
            </Link>
            <Link href="/equipamentos" className="whitespace-nowrap" style={{ color: 'var(--ink-secondary)' }}>
              Equipamentos
            </Link>
          </nav>
          <span className="order-2 shrink-0 whitespace-nowrap lg:order-3">
            <ActionLink href="/#perfis" variant="primary">
              Falar com a Khroma
            </ActionLink>
          </span>
        </div>
      </Container>
    </header>
  );
}
