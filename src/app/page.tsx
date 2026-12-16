import { HOME_FAQ_ENTRIES, HOME_KEY_TAKEAWAYS } from '@/content/home-faq-content';
import { HOME_HERO_CONTENT } from '@/content/home-hub-content';
import { KNOWLEDGE_TEASERS } from '@/content/knowledge-teasers-content';
import { EcosystemOverviewSection } from '@/modules/landing/components/EcosystemOverviewSection';
import { FaqSection } from '@/modules/landing/components/FaqSection';
import { HeroSection } from '@/modules/landing/components/HeroSection';
import { KeyTakeawaysSection } from '@/modules/landing/components/KeyTakeawaysSection';
import { KnowledgeTeaserSection } from '@/modules/landing/components/KnowledgeTeaserSection';
import { JsonLdScript } from '@/modules/seo/JsonLdScript';
import { buildHomeHubGraph } from '@/modules/seo/graph-home-builder';
import { buildPageMetadata } from '@/modules/seo/metadata-builder';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'KHROMA & Co. | Automação, Controle de Acesso e Segurança',
  description:
    'Ecossistema brasileiro de automação e controle de acesso para condomínios, empresas e indústrias: KHROMA ONE, KHROMA Indústria e a rede ORBITAL.',
  routePath: '/',
  indexable: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLdScript graph={buildHomeHubGraph(HOME_FAQ_ENTRIES)} />
      <HeroSection content={HOME_HERO_CONTENT} backgroundVideoSrc="/videos/khroma-one-segments.mp4" />
      <EcosystemOverviewSection />
      <KeyTakeawaysSection title="Principais pontos" takeaways={HOME_KEY_TAKEAWAYS} />
      <KnowledgeTeaserSection tone="muted" content={KNOWLEDGE_TEASERS.home} />
      <FaqSection id="faq-home" title="Perguntas frequentes" entries={HOME_FAQ_ENTRIES} />
    </>
  );
}
