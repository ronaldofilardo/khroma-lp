import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { HERO_CONSUMER_CONTENT } from '@/content/consumer-hero-content';
import { HOME_BUSINESS_AREAS, HOME_HERO_CONTENT } from '@/content/home-hub-content';

function readProjectFile(relativePath: string): string {
  return fs.readFileSync(path.join(process.cwd(), relativePath), 'utf8');
}

describe('landing-content regressions', () => {
  it('define headline, subtitle e ausencia de CTAs no hero da raiz', () => {
    expect(HOME_HERO_CONTENT.headline).toBe(
      'Somos um ecossistema de soluções inteligentes que reúne softwares analíticos para automação, segurança, gestão e eficiência operacional.',
    );
    expect(HOME_HERO_CONTENT.subtitle).toBe(
      'Nascemos no entendimento de que a automação, em geral, deixou de ser um luxo futurista, se tornando uma necessidade prática no cotidiano, gerando conforto, segurança, economia e valor ao seu patrimônio.',
    );
    expect(HOME_HERO_CONTENT.primaryCta).toBeUndefined();
    expect(HOME_HERO_CONTENT.secondaryCta).toBeUndefined();
  });

  it('direciona Solucoes residenciais para /solucoes na secao de areas de atuacao', () => {
    const residentialArea = HOME_BUSINESS_AREAS.find((area) => area.id === 'residenciais');
    expect(residentialArea).toBeDefined();
    expect(residentialArea?.title).toBe('Soluções residenciais');
    expect(residentialArea?.href).toBe('/solucoes');
  });

  it('ordena Principais pontos apos EcosystemOverviewSection e antes de KnowledgeTeaserSection na raiz', () => {
    const pageSource = readProjectFile('src/app/page.tsx');
    const ecosystemIdx = pageSource.indexOf('<EcosystemOverviewSection />');
    const takeawaysIdx = pageSource.indexOf('<KeyTakeawaysSection');
    const knowledgeIdx = pageSource.indexOf('<KnowledgeTeaserSection');

    expect(ecosystemIdx).toBeGreaterThan(-1);
    expect(takeawaysIdx).toBeGreaterThan(ecosystemIdx);
    expect(knowledgeIdx).toBeGreaterThan(takeawaysIdx);
  });

  it('renderiza o container de CTAs do HeroSection apenas quando ha primaryCta ou secondaryCta', () => {
    const heroSource = readProjectFile('src/modules/landing/components/HeroSection.tsx');
    expect(heroSource).toContain('(content.primaryCta || content.secondaryCta) &&');
    expect(heroSource).toContain('content.primaryCta &&');
    expect(heroSource).toContain('content.secondaryCta &&');
  });

  it('define headline e rotulos de CTAs atualizados em /para-clientes', () => {
    expect(HERO_CONSUMER_CONTENT.headline).toBe(
      'Soluções inteligentes, equipamentos e atendimento regional para seu dia-a-dia',
    );
    expect(HERO_CONSUMER_CONTENT.primaryCta).toEqual({
      label: 'Atendimento',
      href: '#formulario',
    });
    expect(HERO_CONSUMER_CONTENT.secondaryCta).toEqual({
      label: 'Me tornar Parceiro',
      href: '/parceiros',
    });
  });

  it('atualiza o texto da opengraph-image de /para-clientes', () => {
    const ogSource = readProjectFile('src/app/para-clientes/opengraph-image.tsx');
    expect(ogSource).toContain(
      'Soluções inteligentes, equipamentos e atendimento regional para seu dia-a-dia',
    );
    expect(ogSource).not.toContain('atendimento regional para a sua operação');
  });

  it('atualiza o titulo principal de /equipamentos para KHROMA Industria', () => {
    const equipamentosSource = readProjectFile('src/app/equipamentos/page.tsx');
    expect(equipamentosSource).toContain(
      'KHROMA Indústria: Equipamentos desenvolvidos e fabricados',
    );
    expect(equipamentosSource).not.toContain(
      'Equipamentos físicos desenvolvidos e fabricados pela KHROMA Indústria',
    );
  });
});
