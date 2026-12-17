import { ActionLink, Container, Section } from '@/design-system';

interface CatalogTeaserSectionProps {
  audience?: 'hub' | 'partner' | 'consumer';
}

const TEASER_SUBTITLE_BY_AUDIENCE: Record<'hub' | 'partner' | 'consumer', string> = {
  hub: 'Conheça o portfólio completo de serviços de portaria, vigilância e IA e a linha de equipamentos em comodato de 24, 36 ou 48 meses.',
  partner:
    'Fornecimento de equipamentos de ponta com serviços de IA embarcada, licenciamento 1:1 e sinais lógicos no CRM enquanto você define seu próprio preço.',
  consumer:
    'Soluções completas de portaria, vigilância, identificação e IA com equipamentos fornecidos nos modelos comerciais aplicáveis via parceiro regional.',
};

const HARDWARE_COPY_BY_AUDIENCE: Record<'hub' | 'partner' | 'consumer', string> = {
  hub: 'Totem Piso 2,5 m, Totem Parede 1,6 m, Totem com LED, Mídia Outdoor, Câmera IP 2MP, Roteador 4G e Chip 4G em comodato.',
  partner:
    'Totem Piso 2,5 m, Totem Parede 1,6 m, Totem com LED, Mídia Outdoor, Câmera IP 2MP, Roteador 4G e Chip 4G com rastreio por S/N e homologação de preexistentes.',
  consumer:
    'Totens de vigilância, piso e parede, estruturas de monitoramento, câmera IP 2MP, roteador 4G e equipamentos de conectividade.',
};

export function CatalogTeaserSection({ audience = 'hub' }: CatalogTeaserSectionProps) {
  const isConsumer = audience === 'consumer';
  return (
    <Section id="catalogo" tone="muted" ariaLabel="Catálogo de serviços e equipamentos">
      <Container>
        <div className="space-y-8">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
              {isConsumer
                ? 'Soluções inteligentes e equipamentos para a sua operação'
                : 'Portfólio completo: soluções especializadas e equipamentos'}
            </h2>
            <p className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {TEASER_SUBTITLE_BY_AUDIENCE[audience]}
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <article
              className="flex flex-col justify-between border p-6"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
              }}
            >
              <div className="space-y-2">
                <h3 className="text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
                  Serviços para Condomínios, Empresas, Indústrias e Residências
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  Portaria Inteligente com videochamada, Vigilância Colaborativa (7 dias), Botão S.O.S., LPR e Biometria
                  Facial (até 30 dias), Mapa de Calor, Contador de Objetos, Detecção de Humano, Perímetro e Garupa.
                </p>
              </div>
              <div className="mt-5">
                <ActionLink href="/servicos" variant="secondary">
                  Explorar serviços
                </ActionLink>
              </div>
            </article>
            <article
              className="flex flex-col justify-between border p-6"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
              }}
            >
              <div className="space-y-2">
                <h3 className="text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
                  {isConsumer
                    ? 'Equipamentos e Modelos Comerciais'
                    : 'Equipamentos KHROMA Indústria (Comercialização, Locação e Comodato)'}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {HARDWARE_COPY_BY_AUDIENCE[audience]}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <ActionLink href="/equipamentos" variant="secondary">
                  {isConsumer ? 'Ver equipamentos disponíveis' : 'Ver equipamentos KHROMA Indústria'}
                </ActionLink>
              </div>
            </article>
          </div>
        </div>
      </Container>
    </Section>
  );
}
