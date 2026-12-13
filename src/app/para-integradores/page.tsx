import { FAQ_B2B_ENTRIES } from '@/content/faq-b2b-content';
import { HERO_B2B_CONTENT, KEY_TAKEAWAYS_B2B } from '@/content/hero-b2b-content';
import { HOW_IT_WORKS_B2B, TRUST_AUTHORITY_ITEMS } from '@/content/how-it-works-b2b-content';
import { KNOWLEDGE_TEASERS } from '@/content/knowledge-teasers-content';
import { COMPARISON_B2B, PILLARS_B2B } from '@/content/pillars-b2b-content';
import { Container, Section } from '@/design-system';
import { CatalogTeaserSection } from '@/modules/catalog/components/CatalogTeaserSection';
import { ComparisonTableSection } from '@/modules/landing/components/ComparisonTableSection';
import { FaqSection } from '@/modules/landing/components/FaqSection';
import { HeroSection } from '@/modules/landing/components/HeroSection';
import { HowItWorksSection } from '@/modules/landing/components/HowItWorksSection';
import { KeyTakeawaysSection } from '@/modules/landing/components/KeyTakeawaysSection';
import { KnowledgeTeaserSection } from '@/modules/landing/components/KnowledgeTeaserSection';
import { TrustAuthoritySection } from '@/modules/landing/components/TrustAuthoritySection';
import { ValuePillarsSection } from '@/modules/landing/components/ValuePillarsSection';
import { LeadForm } from '@/modules/lead/components/LeadForm';
import { JsonLdScript } from '@/modules/seo/JsonLdScript';
import { buildB2bJsonLdGraph } from '@/modules/seo/graph-b2b-builder';
import { buildPageMetadata } from '@/modules/seo/metadata-builder';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'KHROMA & Co. para Integradores | Rede ORBITAL',
  description:
    'Fornecedor de equipamentos de ponta com IA embarcada, gestão da carteira de clientes finais, estoque por S/N e cobrança via gateway Asaas integrado.',
  routePath: '/para-integradores',
  indexable: true,
});

export default function IntegradoresPage() {
  return (
    <>
      <JsonLdScript graph={buildB2bJsonLdGraph(FAQ_B2B_ENTRIES, HOW_IT_WORKS_B2B)} />
      <HeroSection content={HERO_B2B_CONTENT} />
      <KeyTakeawaysSection title="Principais pontos para Integradores" takeaways={KEY_TAKEAWAYS_B2B} />
      <ValuePillarsSection title="Operação do Integrador na Plataforma KHROMA" pillars={PILLARS_B2B} />
      <CatalogTeaserSection audience="partner" />
      <ComparisonTableSection
        id="comparativo"
        tableContent={COMPARISON_B2B}
        cta={{ label: 'Solicitar credenciamento de integrador', href: '#cadastro-integrador' }}
      />
      <HowItWorksSection id="como-funciona" content={HOW_IT_WORKS_B2B} />
      <TrustAuthoritySection title="Segurança, Arquitetura de Dados e LGPD" pillars={TRUST_AUTHORITY_ITEMS} />
      <KnowledgeTeaserSection content={KNOWLEDGE_TEASERS.integradores} />
      <FaqSection id="faq" title="Perguntas frequentes de Integradores" entries={FAQ_B2B_ENTRIES} />
      <Section id="cadastro-integrador" tone="muted" ariaLabel="Cadastro de Integradores">
        <Container>
          <div className="mx-auto max-w-2xl space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold" style={{ color: 'var(--ink-primary)' }}>
                Solicitar credenciamento como Integrador KHROMA
              </h2>
              <p className="text-base" style={{ color: 'var(--ink-secondary)' }}>
                Preencha seus dados com DDD para triagem direta da equipe regional KHROMA.
              </p>
            </div>
            <LeadForm
              audienceProfile="PARTNER_B2B"
              defaultPartnerProfile="INTEGRADOR"
              submitLabel="Solicitar credenciamento"
              trustNote="Retorno via equipe regional · Dados protegidos conforme LGPD"
            />
          </div>
        </Container>
      </Section>
    </>
  );
}
