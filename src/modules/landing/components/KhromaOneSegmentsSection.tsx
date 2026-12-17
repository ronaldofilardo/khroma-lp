import Image from 'next/image';
import { KHROMA_ONE_SEGMENTS } from '@/content/khroma-one-solutions-content';
import { ActionLink, CircleIcon, Container, Section } from '@/design-system';
import type { CircleIconName } from '@/design-system';

const SEGMENT_ICONS: readonly CircleIconName[] = ['building', 'cpu', 'network', 'shield'];

export function KhromaOneSegmentsSection() {
  return (
    <Section id="segmentos-solucoes" tone="dark" reveal ariaLabel="Aplicações por segmento">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ backgroundColor: 'var(--surface-obsidian)' }}
      >
        <Image
          src="/images/khroma-one-neural-core.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/15 to-black/85" />
      </div>
      <div className="relative z-10">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {KHROMA_ONE_SEGMENTS.map((segmentGroup, index) => (
              <article
                key={segmentGroup.id}
                id={segmentGroup.id}
                className="border p-6 backdrop-blur-[2px] transition-colors duration-200 hover:border-[var(--brand-violet)]"
                style={{
                  backgroundColor: 'var(--surface-scrim-soft)',
                  borderColor: 'var(--border-glass-strong)',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <div className="flex items-center gap-3">
                  <CircleIcon name={SEGMENT_ICONS[index % SEGMENT_ICONS.length] ?? 'shield'} size={34} tone="accent" />
                  <h2 className="text-xl font-medium tracking-tight" style={{ color: 'var(--ink-inverse)' }}>
                    {segmentGroup.title}
                  </h2>
                </div>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed" style={{ color: 'var(--ink-inverse-soft)' }}>
                  {segmentGroup.entries.map((solutionLabel) => (
                    <li key={solutionLabel}>{solutionLabel}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <ActionLink href="/para-clientes#formulario" variant="primary" surface="dark">
              Quero conhecer as soluções
            </ActionLink>
            <ActionLink href="/servicos" variant="secondary" surface="dark">
              Ver catálogo técnico de serviços
            </ActionLink>
          </div>
        </Container>
      </div>
    </Section>
  );
}
