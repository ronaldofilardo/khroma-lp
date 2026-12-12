import { HOME_FAQ_ENTRIES, HOME_KEY_TAKEAWAYS } from '@/content/home-faq-content';
import { HOME_HERO_CONTENT } from '@/content/home-hub-content';
import { EcosystemOverviewSection } from '@/modules/landing/components/EcosystemOverviewSection';
import { FaqSection } from '@/modules/landing/components/FaqSection';
import { HeroSection } from '@/modules/landing/components/HeroSection';
import { KeyTakeawaysSection } from '@/modules/landing/components/KeyTakeawaysSection';
import { JsonLdScript } from '@/modules/seo/JsonLdScript';
import { buildHomeHubGraph } from '@/modules/seo/graph-audience-builders';
import { buildPageMetadata } from '@/modules/seo/metadata-builder';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'KHROMA & Co. | Ecossistema de Tecnologia e Automação',
  description:
    'A KHROMA & Co. desenvolve soluções inteligentes (KHROMA One), equipamentos (KHROMA Indústria), rede de parceiros (ORBITAL) e atendimento a clientes.',
  routePath: '/',
  indexable: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLdScript graph={buildHomeHubGraph(HOME_FAQ_ENTRIES)} />
      <HeroSection content={HOME_HERO_CONTENT} />
      <KeyTakeawaysSection title="Principais pontos da KHROMA & Co." takeaways={HOME_KEY_TAKEAWAYS} />
      <EcosystemOverviewSection />
      <FaqSection id="faq-home" title="Perguntas frequentes" entries={HOME_FAQ_ENTRIES} />
    </>
  );
}
