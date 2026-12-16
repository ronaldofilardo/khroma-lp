import Link from 'next/link';
import { BrandMark, Container } from '@/design-system';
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
      className="border-t py-12 pb-[calc(6.5rem+env(safe-area-inset-bottom))] text-sm sm:pb-14"
      style={{
        backgroundColor: 'var(--surface-obsidian)',
        borderColor: 'var(--border-obsidian)',
        borderTopWidth: 'var(--border-frame)',
        color: 'var(--ink-inverse-muted)',
      }}
    >
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            <BrandMark variant="negative" showWordmark symbolSize={28} />
            <p className="text-xs font-normal" style={{ color: 'var(--ink-inverse)' }}>
              {SITE_CONFIG.brandName} — {SITE_CONFIG.tagline}
            </p>
            <p className="text-xs">{institutionalSummary}</p>
          </div>
          <nav aria-label="Links institucionais e legais" className="flex max-w-md flex-wrap gap-x-5 gap-y-2.5">
            {FOOTER_NAV_LINKS.map((footerLink) => (
              <Link
                key={footerLink.href}
                href={footerLink.href}
                className="inline-flex min-h-[40px] items-center py-1 transition-colors hover:text-white"
                style={{ transitionDuration: 'var(--motion-duration-fast)' }}
              >
                {footerLink.label}
              </Link>
            ))}
          </nav>
        </div>
        <p
          className="mt-8 border-t pt-6 text-center text-sm font-bold"
          style={{
            borderColor: 'var(--border-obsidian)',
            color: 'var(--ink-inverse)',
          }}
        >
          &quot;Que todos vejam, saibam, reflitam e entendam que foi a mão do Senhor quem fez isso&quot; Isaías 41:20
        </p>
      </Container>
    </footer>
  );
}
