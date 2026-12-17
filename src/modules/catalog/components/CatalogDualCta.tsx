import Link from 'next/link';
import { ActionLink, Container, Section } from '@/design-system';

export function CatalogDualCta() {
  return (
    <Section ariaLabel="Próximo passo por perfil">
      <Container>
        <div className="grid gap-6 md:grid-cols-2">
          <article
            className="flex flex-col justify-between border p-6"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-accent)' }}>
                Para Clientes Finais (CPF ou CNPJ)
              </p>
              <h2 className="text-xl font-medium tracking-tight" style={{ color: 'var(--ink-primary)' }}>
                Implante no condomínio, empresa, indústria ou residência
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Receba atendimento após triagem na KHROMA para dimensionar soluções e equipamentos no modelo comercial adequado ao seu projeto.
              </p>
            </div>
            <div className="mt-5">
              <ActionLink href="/para-clientes#formulario" variant="primary">
                Sou Cliente Final
              </ActionLink>
            </div>
          </article>

          <article
            className="flex flex-col justify-between border p-6"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-accent)' }}>
                Para Parceiros B2B
              </p>
              <h2 className="text-xl font-medium tracking-tight" style={{ color: 'var(--ink-primary)' }}>
                Oferte na sua carteira ou opere uma carteira regional
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Integradores implantam e definem o preço ao cliente; parceiros Master lideram carteiras
                regionais com custódia nativa.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <ActionLink href="/para-integradores#cadastro-integrador" variant="secondary">
                Sou Integrador
              </ActionLink>
              <Link
                href="/para-gestores"
                className="text-sm font-semibold underline"
                style={{ color: 'var(--ink-accent)' }}
              >
                Sou Master / Distribuidor
              </Link>
            </div>
          </article>
        </div>
      </Container>
    </Section>
  );
}
