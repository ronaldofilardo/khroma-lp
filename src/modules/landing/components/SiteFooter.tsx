import Link from 'next/link';
import { Container } from '@/design-system';
import { SITE_CONFIG, getSiteEntityProfile } from '@/lib/site-config';

export function SiteFooter() {
  const entity = getSiteEntityProfile();
  const institutionalSummary =
    entity.legalName && entity.taxId
      ? `${entity.legalName} · CNPJ ${entity.taxId}${entity.dpoContact ? ` · DPO: ${entity.dpoContact}` : ''}`
      : 'Atendimento institucional e canal LGPD disponíveis via formulário oficial.';
  return (
    <footer
      className="border-t py-10 text-sm"
      style={{
        backgroundColor: 'var(--surface-muted)',
        borderColor: 'var(--border-subtle)',
        color: 'var(--ink-secondary)',
      }}
    >
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold" style={{ color: 'var(--ink-primary)' }}>
              {SITE_CONFIG.brandName} — Licenciamento, Comodato e Automação B2B
            </p>
            <p className="mt-1">
              {institutionalSummary}
            </p>
          </div>
          <nav aria-label="Links institucionais e legais" className="flex flex-wrap gap-5">
            <Link href="/para-gestores">Gestores</Link>
            <Link href="/para-integradores">Integradores</Link>
            <Link href="/para-clientes">Clientes</Link>
            <Link href="/servicos">Serviços</Link>
            <Link href="/equipamentos">Equipamentos</Link>
            <Link href="/conhecimento">Conhecimento</Link>
            <Link href="/glossario">Glossário</Link>
            <Link href="/privacidade">Privacidade</Link>
            <Link href="/termos">Termos de Uso</Link>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
