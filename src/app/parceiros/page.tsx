import { KNOWLEDGE_TEASERS } from '@/content/knowledge-teasers-content';
import { Container, Section } from '@/design-system';
import { KnowledgeTeaserSection } from '@/modules/landing/components/KnowledgeTeaserSection';
import { OrbitalHeroSection } from '@/modules/landing/components/OrbitalHeroSection';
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
      <OrbitalHeroSection />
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
