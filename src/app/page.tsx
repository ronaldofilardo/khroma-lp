import { HOME_HERO_CONTENT, ROLE_COMPARISON_ROWS } from '@/content/home-hub-content';
import { CatalogSummaryTable } from '@/modules/catalog/components/CatalogSummaryTable';
import { CatalogTeaserSection } from '@/modules/catalog/components/CatalogTeaserSection';
import { AudienceTriadSection } from '@/modules/landing/components/AudienceTriadSection';
import { HeroSection } from '@/modules/landing/components/HeroSection';
import { JsonLdScript } from '@/modules/seo/JsonLdScript';
import { buildHomeHubGraph } from '@/modules/seo/graph-audience-builders';
import { buildPageMetadata } from '@/modules/seo/metadata-builder';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'Khroma | Portaria Inteligente, Controle de Acesso e IA',
  description:
    'Plataforma de portaria inteligente, controle de acesso, câmeras e totens conectando Gestores, Integradores e clientes finais em todo o Brasil.',
  routePath: '/',
  indexable: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLdScript graph={buildHomeHubGraph()} />
      <HeroSection content={HOME_HERO_CONTENT} />
      <AudienceTriadSection />
      <CatalogSummaryTable
        id="papeis"
        title="Quem faz o quê na rede Khroma"
        subtitle="Separação objetiva entre gestão regional, implantação comercial e contratação na ponta."
        headers={['Papel', 'Foco Principal', 'Responsabilidades', 'Acesso ao CRM']}
        rows={ROLE_COMPARISON_ROWS}
      />
      <CatalogTeaserSection audience="hub" />
    </>
  );
}
