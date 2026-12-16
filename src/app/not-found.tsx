import type { Metadata } from 'next';
import Link from 'next/link';
import { ActionLink, Container, Section } from '@/design-system';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Página não encontrada',
  description:
    'O endereço acessado não existe ou foi movido. Navegue pelas soluções KHROMA para parceiros B2B ou atendimento a condomínios, empresas, indústrias e residências.',
  robots: { index: false, follow: true },
};

const RECOVERY_LINKS = [
  { href: '/parceiros', label: 'Parceiros ORBITAL' },
  { href: '/para-clientes', label: 'Clientes' },
  { href: '/solucoes', label: 'Soluções KHROMA ONE' },
  { href: '/equipamentos', label: 'Equipamentos KHROMA Indústria' },
] as const;

export default function NotFoundPage() {
  return (
    <Section ariaLabel="Página não encontrada">
      <Container>
        <div className="mx-auto max-w-2xl space-y-6 py-8 text-center">
          <p
            className="inline-block border px-3 py-1 text-xs font-semibold uppercase tracking-wider"
            style={{
              backgroundColor: 'var(--surface-muted)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--surface-accent)',
              borderRadius: 'var(--radius-sm)',
            }}
          >
            Erro 404 · Página não encontrada
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
            Este endereço não existe na {SITE_CONFIG.brandName}
          </h1>
          <p className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            O link pode ter sido alterado ou removido. Utilize os atalhos abaixo para acessar o portal de parceiros B2B ou atendimento regional.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {RECOVERY_LINKS.map((routeEntry) => (
              <Link
                key={routeEntry.href}
                href={routeEntry.href}
                className="border px-4 py-2 text-sm font-medium transition-opacity hover:opacity-80"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                {routeEntry.label}
              </Link>
            ))}
          </div>
          <div className="pt-2">
            <ActionLink href="/para-clientes#formulario" variant="primary">
              Falar com a KHROMA
            </ActionLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
