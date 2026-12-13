import { COMPARISON_CONSUMER, FAQ_CONSUMER_ENTRIES } from '@/content/consumer-faq-table-content';
import {
  HERO_CONSUMER_CONTENT,
  HOW_IT_WORKS_CONSUMER,
  KEY_TAKEAWAYS_CONSUMER,
  TRUST_CONSUMER_ITEMS,
} from '@/content/consumer-hero-content';
import { KNOWLEDGE_TEASERS } from '@/content/knowledge-teasers-content';
import { Container, Section } from '@/design-system';
import { CatalogTeaserSection } from '@/modules/catalog/components/CatalogTeaserSection';
import { ClientAudiencesSection } from '@/modules/landing/components/ClientAudiencesSection';
import { ComparisonTableSection } from '@/modules/landing/components/ComparisonTableSection';
import { FaqSection } from '@/modules/landing/components/FaqSection';
import { HeroSection } from '@/modules/landing/components/HeroSection';
import { HowItWorksSection } from '@/modules/landing/components/HowItWorksSection';
import { KeyTakeawaysSection } from '@/modules/landing/components/KeyTakeawaysSection';
import { KnowledgeTeaserSection } from '@/modules/landing/components/KnowledgeTeaserSection';
import { TrustAuthoritySection } from '@/modules/landing/components/TrustAuthoritySection';
import { LeadForm } from '@/modules/lead/components/LeadForm';
import { JsonLdScript } from '@/modules/seo/JsonLdScript';
import { buildConsumerJsonLdGraph } from '@/modules/seo/graph-consumer-builder';
import { buildPageMetadata } from '@/modules/seo/metadata-builder';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'Controle de Acesso para Condomínios e Empresas | KHROMA',
  description:
    'Portaria inteligente, biometria facial, LPR e vigilância colaborativa para condomínios, empresas, indústrias e propriedades rurais via integrador credenciado.',
  routePath: '/para-clientes',
  indexable: true,
  ogImagePath: '/para-clientes/opengraph-image',
});

export default function ConsumersPage() {
  return (
    <>
      <JsonLdScript graph={buildConsumerJsonLdGraph(FAQ_CONSUMER_ENTRIES, HOW_IT_WORKS_CONSUMER)} />
      <HeroSection content={HERO_CONSUMER_CONTENT} />
      <ClientAudiencesSection />
      <KeyTakeawaysSection
        title="Possibilidades de contratação para a sua operação"
        takeaways={KEY_TAKEAWAYS_CONSUMER}
      />
      <CatalogTeaserSection audience="consumer" />
      <ComparisonTableSection
        id="comparativo-clientes"
        tableContent={COMPARISON_CONSUMER}
        cta={{ label: 'Falar com um especialista', href: '#formulario' }}
      />
      <HowItWorksSection id="implantacao" content={HOW_IT_WORKS_CONSUMER} />
      <TrustAuthoritySection title="Segurança de Dados e Proteção LGPD" pillars={TRUST_CONSUMER_ITEMS} />
      <KnowledgeTeaserSection content={KNOWLEDGE_TEASERS.clientes} />
      <FaqSection id="faq-clientes" title="Perguntas frequentes" entries={FAQ_CONSUMER_ENTRIES} />
      <Section id="formulario" tone="muted" ariaLabel="Solicitar atendimento comercial">
        <Container>
          <div className="mx-auto max-w-2xl space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--surface-accent)' }}>
                Solicitar atendimento comercial
              </p>
              <h2 className="text-2xl font-bold" style={{ color: 'var(--ink-primary)' }}>
                Solicitar atendimento na sua região
              </h2>
              <p className="text-base" style={{ color: 'var(--ink-secondary)' }}>
                Todos os leads chegam à KHROMA para triagem e encaminhamento ao parceiro regional adequado.
              </p>
            </div>
            <LeadForm
              audienceProfile="CONSUMER_CLIENT"
              formVariant="consumer"
              submitLabel="Solicitar atendimento"
              trustNote="Triagem centralizada na KHROMA · Dados protegidos conforme LGPD"
            />
          </div>
        </Container>
      </Section>
    </>
  );
}
