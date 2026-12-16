import Image from 'next/image';
import type { TrustPillar } from '@/content/how-it-works-b2b-content';
import { Container, Section } from '@/design-system';

interface TrustAuthoritySectionProps {
  title: string;
  pillars: readonly TrustPillar[];
}

const PILLAR_COLORS = ['var(--brand-violet)', 'var(--brand-lilac)', 'var(--brand-gold)', 'var(--brand-bronze)'] as const;
const PANEL_FRAME_STYLE = {
  backgroundColor: 'var(--surface-obsidian)',
  border: 'var(--border-frame) solid var(--border-obsidian)',
  borderRadius: 'var(--radius-md)',
} as const;

export function TrustAuthoritySection({ title, pillars }: TrustAuthoritySectionProps) {
  return (
    <Section tone="muted" reveal ariaLabel={title}>
      <Container>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch">
          <div className="flex flex-col justify-between space-y-5 p-6 sm:p-8" style={PANEL_FRAME_STYLE}>
            <div className="space-y-3">
              <span className="block text-xs font-normal uppercase tracking-[0.16em]" style={{ color: 'var(--brand-gold)' }}>
                Arquitetura de confiança KHROMA &gt;&gt;
              </span>
              <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
                {PILLAR_COLORS.map((colorToken, index) => (
                  <span key={`bar-${index}`} className="h-1 rounded-full" style={{ backgroundColor: colorToken }} />
                ))}
              </div>
            </div>
            <div className="space-y-3">
              {pillars.map((pillar, index) => (
                <article
                  key={pillar.title}
                  className="rounded-xl border border-[var(--border-obsidian)] p-4 transition-colors hover:border-[var(--brand-violet)]"
                  style={{ backgroundColor: 'var(--surface-obsidian-elevated)' }}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="khroma-svg-pulse inline-block h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: PILLAR_COLORS[index % PILLAR_COLORS.length] ?? 'var(--brand-violet)' }}
                    />
                    <h3 className="text-sm font-semibold" style={{ color: 'var(--ink-inverse)' }}>{pillar.title}</h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-inverse-muted)' }}>
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden p-5 sm:min-h-[360px] sm:p-8" style={PANEL_FRAME_STYLE}>
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <Image src="/images/khroma-security-3d.webp" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="khroma-fins-bg object-cover opacity-80" />
              <div
                className="khroma-fins-sheen absolute inset-0"
                style={{ background: 'linear-gradient(115deg, transparent 34%, rgba(234, 132, 242, 0.14) 48%, rgba(232, 200, 162, 0.16) 53%, transparent 68%)' }}
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.86) 0%, rgba(0, 0, 0, 0.45) 55%, rgba(0, 0, 0, 0.88) 100%)' }}
              />
            </div>
            <div className="relative z-10 space-y-3">
              <p className="text-xs font-normal uppercase tracking-[0.16em]" style={{ color: 'var(--brand-gold)' }}>
                GOVERNANÇA &amp; LGPD &gt;&gt;
              </p>
              <h2 className="text-2xl font-medium tracking-tight sm:text-3xl" style={{ color: 'var(--ink-inverse)' }}>
                {title}
              </h2>
            </div>
            <p className="relative z-10 mt-6 text-sm leading-relaxed" style={{ color: 'var(--ink-inverse-muted)' }}>
              Dados criptografados em trânsito, consentimento ativo LGPD e operação regional auditável em todo o Brasil.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
