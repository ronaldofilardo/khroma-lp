import { KNOWLEDGE_TEASERS } from '@/content/knowledge-teasers-content';
import { ORBITAL_ROLES } from '@/content/orbital-partner-content';
import { Container, Section } from '@/design-system';
import { KnowledgeTeaserSection } from '@/modules/landing/components/KnowledgeTeaserSection';
import { OrbitalDiagramSvg } from '@/modules/landing/components/OrbitalDiagramSvg';
import { OrbitalRecurrenceSection } from '@/modules/landing/components/OrbitalRecurrenceSection';
import { OrbitalSections } from '@/modules/landing/components/OrbitalSections';
import { LeadForm } from '@/modules/lead/components/LeadForm';
import { JsonLdScript } from '@/modules/seo/JsonLdScript';
import { buildParceirosGraph } from '@/modules/seo/graph-orbital-solutions-builders';
import { buildPageMetadata } from '@/modules/seo/metadata-builder';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'Seja Parceiro ORBITAL | Rede de Integradores KHROMA',
  description:
    'ORBITAL: arquitetura de parceria para Master e Integradores desenvolverem mercados, carteiras recorrentes e estrutura operacional com CRM integrado.',
  routePath: '/parceiros',
  indexable: true,
  ogImagePath: '/parceiros/opengraph-image',
});

export default function ParceirosPage() {
  return (
    <>
      <JsonLdScript graph={buildParceirosGraph()} />
      <Section ariaLabel="ORBITAL: arquitetura do ecossistema">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="space-y-5">
              <p className="text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--surface-accent)' }}>
                Parceiros · Ecossistema ORBITAL
              </p>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
                ORBITAL: arquitetura do ecossistema
              </h1>
              <p className="text-base italic" style={{ color: 'var(--ink-secondary)' }}>
                &ldquo;Ecossistemas fortes não crescem por imposição. Crescem por atração.&rdquo;
              </p>
              <div className="space-y-3 pt-2">
                {ORBITAL_ROLES.map((roleCard) => (
                  <div
                    key={roleCard.id}
                    className="border p-4"
                    style={{
                      backgroundColor: 'var(--surface-card)',
                      borderColor: 'var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                    }}
                  >
                    <p className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                      {roleCard.roleLabel} · {roleCard.orbitLabel}
                    </p>
                    <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                      {roleCard.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <OrbitalDiagramSvg />
          </div>
        </Container>
      </Section>

      <OrbitalSections />
      <OrbitalRecurrenceSection />

      <KnowledgeTeaserSection content={KNOWLEDGE_TEASERS.parceiros} />

      <Section id="formulario" tone="muted" ariaLabel="Faça parte do ecossistema ORBITAL">
        <Container>
          <div className="mx-auto max-w-2xl space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--surface-accent)' }}>
                Conversão ORBITAL
              </p>
              <h2 className="text-2xl font-bold" style={{ color: 'var(--ink-primary)' }}>
                Faça parte do ecossistema
              </h2>
              <p className="text-base" style={{ color: 'var(--ink-secondary)' }}>
                Envie seus dados para atuar como Master ou Integrador. A triagem e o encaminhamento são conduzidos pela
                KHROMA.
              </p>
            </div>
            <LeadForm
              audienceProfile="PARTNER_B2B"
              formVariant="orbital"
              defaultPartnerProfile="GESTOR"
              submitLabel="Quero ser parceiro ORBITAL"
              trustNote="Triagem centralizada na KHROMA · Dados protegidos conforme LGPD"
            />
          </div>
        </Container>
      </Section>
    </>
  );
}
