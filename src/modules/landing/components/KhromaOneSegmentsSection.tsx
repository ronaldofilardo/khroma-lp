import { KHROMA_ONE_SEGMENTS } from '@/content/khroma-one-solutions-content';
import { ActionLink, Container, Section } from '@/design-system';

export function KhromaOneSegmentsSection() {
  return (
    <Section id="segmentos-solucoes" tone="muted" ariaLabel="Aplicações por segmento">
      <Container>
        <div className="grid gap-6 md:grid-cols-2">
          {KHROMA_ONE_SEGMENTS.map((segmentGroup) => (
            <article
              key={segmentGroup.id}
              id={segmentGroup.id}
              className="border p-6"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
              }}
            >
              <h2 className="text-xl font-bold" style={{ color: 'var(--ink-primary)' }}>
                {segmentGroup.title}
              </h2>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {segmentGroup.entries.map((solutionLabel) => (
                  <li key={solutionLabel}>{solutionLabel}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <ActionLink href="/para-clientes#formulario" variant="primary">
            Quero conhecer as soluções
          </ActionLink>
          <ActionLink href="/servicos" variant="secondary">
            Ver catálogo técnico de serviços
          </ActionLink>
        </div>
      </Container>
    </Section>
  );
}
