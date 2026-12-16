import Link from 'next/link';
import { ActionLink, BrandMark, Container } from '@/design-system';
import { HeaderNavLinks } from './HeaderNavLinks';

export function SiteHeader() {
  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-sm"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--surface-obsidian) 94%, transparent)',
        borderColor: 'var(--border-obsidian)',
        borderBottomWidth: 'var(--border-frame)',
      }}
    >
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-x-2.5 gap-y-1 py-2 sm:gap-x-4 lg:flex-nowrap lg:py-3">
          <Link
            href="/"
            className="order-1 inline-flex min-h-[44px] shrink-0 cursor-pointer items-center"
            aria-label="KHROMA & Co. — Página inicial"
          >
            <BrandMark variant="negative" showWordmark symbolSize={30} />
          </Link>
          <HeaderNavLinks />
          <span className="order-2 shrink-0 whitespace-nowrap lg:order-3">
            <ActionLink href="/para-clientes#formulario" variant="primary" surface="dark" magnetic>
              Falar com a KHROMA
            </ActionLink>
          </span>
        </div>
      </Container>
    </header>
  );
}
