import Link from 'next/link';
import { Container } from '@/design-system';
import { SITE_CONFIG, getSiteEntityProfile } from '@/lib/site-config';

const FOOTER_NAV_LINKS = [
  { href: '/', label: 'Início' },
  { href: '/para-clientes', label: 'Clientes' },
  { href: '/parceiros', label: 'Parceiros' },
  { href: '/solucoes', label: 'Soluções' },
  { href: '/equipamentos', label: 'Equipamentos' },
  { href: '/para-gestores', label: 'Master' },
  { href: '/para-integradores', label: 'Integradores' },
  { href: '/servicos', label: 'Serviços' },
  { href: '/conhecimento', label: 'Conhecimento' },
  { href: '/glossario', label: 'Glossário' },
  { href: '/privacidade', label: 'Privacidade' },
  { href: '/termos', label: 'Termos de Uso' },
] as const;

export function SiteFooter() {
  const entity = getSiteEntityProfile();
  const institutionalSummary =
    entity.legalName && entity.taxId
      ? `${entity.legalName} · CNPJ ${entity.taxId}${entity.dpoContact ? ` · DPO: ${entity.dpoContact}` : ''}`
      : 'Atendimento institucional e canal LGPD disponíveis via formulário oficial.';

  return (
    <footer
      className="border-t py-10 pb-24 text-sm sm:pb-12"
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
              {SITE_CONFIG.brandName} — {SITE_CONFIG.tagline}
            </p>
            <p className="mt-1">{institutionalSummary}</p>
          </div>
          <nav aria-label="Links institucionais e legais" className="flex flex-wrap gap-5">
            {FOOTER_NAV_LINKS.map((footerLink) => (
              <Link key={footerLink.href} href={footerLink.href}>
                {footerLink.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
