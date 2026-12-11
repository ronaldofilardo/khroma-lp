import { AUDIENCE_PATH_CARDS } from '@/content/home-hub-content';
import { ActionLink, Container, Section } from '@/design-system';

export function AudienceTriadSection() {
  return (
    <Section id="perfis" tone="muted" ariaLabel="Escolha seu perfil na rede Khroma">
      <Container>
        <div className="space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
              Escolha a trilha conforme o seu papel
            </h2>
            <p className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Gestores estruturam carteiras regionais, Integradores vendem e implantam na ponta, e Clientes Finais
              (Condomínios, Empresas, Indústrias e Residências) contratam via CPF ou CNPJ sem comprar hardware.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {AUDIENCE_PATH_CARDS.map((card) => (
              <article
                key={card.id}
                className="flex flex-col justify-between border p-6"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderColor: 'var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <div className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--surface-accent)' }}>
                    {card.eyebrow}
                  </p>
                  <h3 className="text-xl font-bold" style={{ color: 'var(--ink-primary)' }}>
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {card.audienceSummary}
                  </p>
                  <ul className="list-disc space-y-1.5 pl-5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    {card.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6">
                  <ActionLink href={card.href} variant="primary">
                    {card.ctaLabel}
                  </ActionLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
