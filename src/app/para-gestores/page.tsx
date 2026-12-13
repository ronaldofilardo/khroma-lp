import { COMPARISON_GESTOR } from '@/content/gestor-comparison-content';
import {
  FAQ_GESTOR_ENTRIES,
  HERO_GESTOR_CONTENT,
  HOW_IT_WORKS_GESTOR,
  KEY_TAKEAWAYS_GESTOR,
  PILLARS_GESTOR,
  TRUST_GESTOR_ITEMS,
} from '@/content/gestor-content';
import { KNOWLEDGE_TEASERS } from '@/content/knowledge-teasers-content';
import { Container, Section } from '@/design-system';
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
import { buildGestorJsonLdGraph } from '@/modules/seo/graph-audience-builders';
import { buildPageMetadata } from '@/modules/seo/metadata-builder';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'KHROMA para Master | Rede ORBITAL e Distribuição',
  description:
    'Desenvolva mercados e redes de integradores com o CRM KHROMA. Centralize carteira regional, leads, Estoque de Distribuição e apuração transparente.',
  routePath: '/para-gestores',
  indexable: true,
});

export default function GestoresPage() {
  return (
    <>
      <JsonLdScript graph={buildGestorJsonLdGraph(FAQ_GESTOR_ENTRIES, HOW_IT_WORKS_GESTOR)} />
      <HeroSection content={HERO_GESTOR_CONTENT} />
      <KeyTakeawaysSection title="Principais pontos para Master" takeaways={KEY_TAKEAWAYS_GESTOR} />
      <ValuePillarsSection title="Estrutura para Gestão Regional e Distribuição" pillars={PILLARS_GESTOR} />
      <ComparisonTableSection
        id="comparativo-gestores"
        tableContent={COMPARISON_GESTOR}
        cta={{ label: 'Quero operar minha carteira no CRM KHROMA', href: '#cadastro-gestor' }}
      />
      <HowItWorksSection id="como-funciona-gestor" content={HOW_IT_WORKS_GESTOR} />
      <TrustAuthoritySection title="Governança de Carteira e Auditoria" pillars={TRUST_GESTOR_ITEMS} />
      <KnowledgeTeaserSection content={KNOWLEDGE_TEASERS.gestores} />
      <FaqSection id="faq-gestores" title="Perguntas frequentes de Master e Distribuidores" entries={FAQ_GESTOR_ENTRIES} />
      <Section id="cadastro-gestor" tone="muted" ariaLabel="Solicitar credenciamento de Master">
        <Container>
          <div className="mx-auto max-w-2xl space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold" style={{ color: 'var(--ink-primary)' }}>
                Solicitar credenciamento como Master ou Distribuidor
              </h2>
              <p className="text-base" style={{ color: 'var(--ink-secondary)' }}>
                Informe sua região de atuação para análise direta da Operadora KHROMA.
              </p>
            </div>
            <LeadForm
              audienceProfile="PARTNER_B2B"
              defaultPartnerProfile="GESTOR"
              submitLabel="Solicitar credenciamento de Master"
              trustNote="Análise pela Operadora KHROMA · Dados protegidos conforme LGPD"
            />
          </div>
        </Container>
      </Section>
    </>
  );
}
