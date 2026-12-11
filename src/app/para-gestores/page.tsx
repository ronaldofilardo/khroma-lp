import { COMPARISON_GESTOR } from '@/content/gestor-comparison-content';
import {
  FAQ_GESTOR_ENTRIES,
  HERO_GESTOR_CONTENT,
  HOW_IT_WORKS_GESTOR,
  KEY_TAKEAWAYS_GESTOR,
  PILLARS_GESTOR,
  TRUST_GESTOR_ITEMS,
} from '@/content/gestor-content';
import { Container, Section } from '@/design-system';
import { ComparisonTableSection } from '@/modules/landing/components/ComparisonTableSection';
import { FaqSection } from '@/modules/landing/components/FaqSection';
import { HeroSection } from '@/modules/landing/components/HeroSection';
import { HowItWorksSection } from '@/modules/landing/components/HowItWorksSection';
import { KeyTakeawaysSection } from '@/modules/landing/components/KeyTakeawaysSection';
import { TrustAuthoritySection } from '@/modules/landing/components/TrustAuthoritySection';
import { ValuePillarsSection } from '@/modules/landing/components/ValuePillarsSection';
import { LeadForm } from '@/modules/lead/components/LeadForm';
import { JsonLdScript } from '@/modules/seo/JsonLdScript';
import { buildGestorJsonLdGraph } from '@/modules/seo/graph-audience-builders';
import { buildPageMetadata } from '@/modules/seo/metadata-builder';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'Khroma CRM para Gestores | Plataforma para Integradores',
  description:
    'Precisa gerir integradores sem planilhas? O Khroma CRM centraliza carteira regional, leads, Estoque de Distribuição e apuração transparente.',
  routePath: '/para-gestores',
  indexable: true,
});

export default function GestoresPage() {
  return (
    <>
      <JsonLdScript graph={buildGestorJsonLdGraph(FAQ_GESTOR_ENTRIES, HOW_IT_WORKS_GESTOR)} />
      <HeroSection content={HERO_GESTOR_CONTENT} />
      <KeyTakeawaysSection title="Principais pontos para Gestores" takeaways={KEY_TAKEAWAYS_GESTOR} />
      <ValuePillarsSection title="Estrutura para Gestão Regional e Distribuição" pillars={PILLARS_GESTOR} />
      <ComparisonTableSection
        id="comparativo-gestores"
        tableContent={COMPARISON_GESTOR}
        cta={{ label: 'Quero gerir minha carteira no Khroma CRM', href: '#cadastro-gestor' }}
      />
      <HowItWorksSection id="como-funciona-gestor" content={HOW_IT_WORKS_GESTOR} />
      <TrustAuthoritySection title="Governança de Carteira e Auditoria" pillars={TRUST_GESTOR_ITEMS} />
      <FaqSection id="faq-gestores" title="Perguntas frequentes de Gestores e Distribuidores" entries={FAQ_GESTOR_ENTRIES} />
      <Section id="cadastro-gestor" tone="muted" ariaLabel="Solicitar credenciamento de Gestor">
        <Container>
          <div className="mx-auto max-w-2xl space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold" style={{ color: 'var(--ink-primary)' }}>
                Solicitar credenciamento como Gestor ou Distribuidor
              </h2>
              <p className="text-base" style={{ color: 'var(--ink-secondary)' }}>
                Informe sua região de atuação para análise direta da Operadora Khroma.
              </p>
            </div>
            <LeadForm
              audienceProfile="PARTNER_B2B"
              defaultPartnerProfile="GESTOR"
              submitLabel="Solicitar credenciamento de Gestor"
              trustNote="Análise pela Operadora Khroma · Dados protegidos conforme LGPD"
            />
          </div>
        </Container>
      </Section>
    </>
  );
}
