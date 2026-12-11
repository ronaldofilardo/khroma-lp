import { COMPARISON_CONSUMER, FAQ_CONSUMER_ENTRIES } from '@/content/consumer-faq-table-content';
import {
  HERO_CONSUMER_CONTENT,
  HOW_IT_WORKS_CONSUMER,
  KEY_TAKEAWAYS_CONSUMER,
  TRUST_CONSUMER_ITEMS,
} from '@/content/consumer-hero-content';
import { Container, Section } from '@/design-system';
import { CatalogTeaserSection } from '@/modules/catalog/components/CatalogTeaserSection';
import { ComparisonTableSection } from '@/modules/landing/components/ComparisonTableSection';
import { FaqSection } from '@/modules/landing/components/FaqSection';
import { HeroSection } from '@/modules/landing/components/HeroSection';
import { HowItWorksSection } from '@/modules/landing/components/HowItWorksSection';
import { KeyTakeawaysSection } from '@/modules/landing/components/KeyTakeawaysSection';
import { TrustAuthoritySection } from '@/modules/landing/components/TrustAuthoritySection';
import { LeadForm } from '@/modules/lead/components/LeadForm';
import { JsonLdScript } from '@/modules/seo/JsonLdScript';
import { buildConsumerJsonLdGraph } from '@/modules/seo/graph-consumer-builder';
import { buildPageMetadata } from '@/modules/seo/metadata-builder';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'Khroma | Residências, Condomínios, Empresas e Indústrias',
  description:
    'Atualize equipamentos pagando licença de uso mensal ao integrador regional e melhore vigilância, identificação, fluxo de pessoal e comportamento (CPF/CNPJ).',
  routePath: '/para-clientes',
  indexable: true,
  ogImagePath: '/para-clientes/opengraph-image',
});

export default function ConsumersPage() {
  return (
    <>
      <JsonLdScript graph={buildConsumerJsonLdGraph(FAQ_CONSUMER_ENTRIES, HOW_IT_WORKS_CONSUMER)} />
      <HeroSection content={HERO_CONSUMER_CONTENT} />
      <KeyTakeawaysSection
        title="Benefícios para residências, condomínios, empresas e indústrias"
        takeaways={KEY_TAKEAWAYS_CONSUMER}
      />
      <CatalogTeaserSection audience="consumer" />
      <ComparisonTableSection
        id="comparativo-clientes"
        tableContent={COMPARISON_CONSUMER}
        cta={{ label: 'Solicitar atendimento regional', href: '#contato-cliente' }}
      />
      <HowItWorksSection id="implantacao" content={HOW_IT_WORKS_CONSUMER} />
      <TrustAuthoritySection title="Segurança de Dados e Proteção LGPD" pillars={TRUST_CONSUMER_ITEMS} />
      <FaqSection id="faq-clientes" title="Perguntas frequentes" entries={FAQ_CONSUMER_ENTRIES} />
      <Section id="contato-cliente" tone="muted" ariaLabel="Solicitar atendimento regional">
        <Container>
          <div className="mx-auto max-w-2xl space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold" style={{ color: 'var(--ink-primary)' }}>
                Solicitar atendimento na sua região
              </h2>
              <p className="text-base" style={{ color: 'var(--ink-secondary)' }}>
                Informe seu telefone com DDD para encaminhamento automático ao integrador credenciado da sua região.
              </p>
            </div>
            <LeadForm
              audienceProfile="CONSUMER_CLIENT"
              submitLabel="Solicitar atendimento regional"
              trustNote="Licença de uso mensal via integrador · Sem compra de equipamentos"
            />
          </div>
        </Container>
      </Section>
    </>
  );
}
