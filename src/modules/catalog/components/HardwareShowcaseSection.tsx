import {
  HARDWARE_PDF_GROUPS,
  HARDWARE_SHOWCASE_ELEMENTS,
} from '@/content/hardware-catalog-groups';
import { Container, Section } from '@/design-system';

const VIEWPORT_STYLE = { backgroundColor: 'var(--surface-panel-deep)', borderColor: 'var(--border-glass)', borderRadius: 'var(--radius-md)' } as const;
const CARD_STYLE = { backgroundColor: 'var(--surface-card)', borderColor: 'var(--border-subtle)', borderRadius: 'var(--radius-md)' } as const;

export function HardwareShowcaseSection() {
  return (
    <>
      <Section id="grupos-industria" ariaLabel="Grupos de equipamentos KHROMA Indústria">
        <Container>
          <div className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-2xl font-medium tracking-tight" style={{ color: 'var(--ink-primary)' }}>
                Linhas de produtos físicos KHROMA Indústria
              </h2>
              <span className="text-xs font-medium" style={{ color: 'var(--ink-accent)' }}>
                <span className="sm:hidden">Deslize para explorar</span>
                <span className="hidden sm:inline">Passe o cursor ou foque para rolar</span>
              </span>
            </div>
            <div
              tabIndex={0}
              aria-label="Lista rolável de linhas de produtos"
              className="khroma-hover-marquee-viewport khroma-no-scrollbar overflow-hidden border py-5"
              style={VIEWPORT_STYLE}
            >
              <div className="khroma-marquee-mask">
                <div className="khroma-hover-marquee-track flex gap-4 px-4">
                  {[0, 1].map((copyIndex) =>
                    HARDWARE_PDF_GROUPS.map((groupEntry) => (
                      <article
                        key={`${copyIndex}-${groupEntry.title}`}
                        aria-hidden={copyIndex === 1 || undefined}
                        data-marquee-clone={copyIndex === 1 ? 'true' : undefined}
                        className="w-[280px] shrink-0 snap-start border p-4 sm:w-[310px]"
                        style={CARD_STYLE}
                      >
                        <h3 className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                          {groupEntry.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                          {groupEntry.description}
                        </p>
                        {groupEntry.hasPendingSpecs ? (
                          <p className="mt-2 text-xs font-medium" style={{ color: 'var(--ink-accent)' }} data-nosnippet>
                            Novas estruturas: [ a preencher ]
                          </p>
                        ) : null}
                      </article>
                    )),
                  )}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="documentacao-tecnica" tone="muted" ariaLabel="Material técnico e de fabricação">
        <Container>
          <div className="space-y-6">
            <div className="max-w-3xl space-y-2">
              <h2 className="text-2xl font-medium tracking-tight" style={{ color: 'var(--ink-primary)' }}>
                Documentação visual e especificações confirmadas
              </h2>
              <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
                Espaços reservados para publicação apenas com fotografias e fichas técnicas oficiais da KHROMA Indústria.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-nosnippet>
              {HARDWARE_SHOWCASE_ELEMENTS.map((elementEntry) => (
                <div key={elementEntry.title} className="border border-dashed p-4" style={CARD_STYLE}>
                  <p className="text-xs font-semibold" style={{ color: 'var(--ink-accent)' }}>
                    {elementEntry.statusLabel}
                  </p>
                  <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    {elementEntry.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
