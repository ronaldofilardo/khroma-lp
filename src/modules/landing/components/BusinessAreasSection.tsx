import { HOME_BUSINESS_AREAS } from '@/content/home-hub-content';
import { Container, Section } from '@/design-system';
import { BusinessAreaCardItem } from './BusinessAreaCardItem';
import { BusinessAreasCircuitBackdrop } from './BusinessAreaConnector';

export function BusinessAreasSection() {
  return (
    <Section id="areas-atuacao" tone="dark" reveal ariaLabel="Quatro áreas de atuação">
      <BusinessAreasCircuitBackdrop />
      <div className="relative z-10">
        <Container>
          <div className="space-y-10">
            <div className="mx-auto max-w-3xl space-y-2.5 text-center">
              <p className="text-xs font-normal uppercase tracking-[0.16em]" style={{ color: 'var(--brand-gold)' }}>
                Quem Somos · Quatro Áreas de Atuação &gt;&gt;
              </p>
              <h2 className="text-2xl font-medium tracking-tight sm:text-3xl" style={{ color: 'var(--ink-inverse)' }}>
                Panorama de atuação e direcionamento no ecossistema
              </h2>
              <p className="text-base leading-relaxed" style={{ color: 'var(--ink-inverse-muted)' }}>
                A página institucional apresenta a dimensão da KHROMA &amp; Co. e direciona cada visitante para a frente
                especializada do seu projeto.
              </p>
            </div>
            <div className="grid gap-x-8 gap-y-12 pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {HOME_BUSINESS_AREAS.map((areaEntry, index) => (
                <BusinessAreaCardItem
                  key={areaEntry.id}
                  areaEntry={areaEntry}
                  showConnector={index < HOME_BUSINESS_AREAS.length - 1}
                />
              ))}
            </div>
          </div>
        </Container>
      </div>
    </Section>
  );
}
