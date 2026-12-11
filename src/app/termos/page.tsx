import type { Metadata } from 'next';
import { Container, Section } from '@/design-system';
import { SITE_CONFIG, buildCanonicalUrl, getSiteEntityProfile } from '@/lib/site-config';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Termos de Uso',
  description: 'Condições gerais de navegação e solicitação de atendimento na Landing Page Khroma.',
  alternates: { canonical: buildCanonicalUrl('/termos') },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  const entity = getSiteEntityProfile();
  const controllerNotice =
    entity.legalName && entity.taxId
      ? `Controlador responsável: ${entity.legalName}, CNPJ ${entity.taxId}${entity.address ? `, ${entity.address}` : ''}.`
      : 'Controlador: Khroma — informações societárias completas disponibilizadas nos instrumentos contratuais específicos de cada adesão.';

  return (
    <Section ariaLabel="Termos de Uso">
      <Container>
        <article className="max-w-3xl space-y-6 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--surface-accent)' }}>
            Condições Institucionais · {SITE_CONFIG.brandName}
          </p>
          <h1 className="text-3xl font-bold" style={{ color: 'var(--ink-primary)' }}>
            Termos de Uso — {SITE_CONFIG.brandName}
          </h1>
          <section className="space-y-2">
            <h2 className="text-xl font-semibold" style={{ color: 'var(--ink-primary)' }}>
              1. Escopo informativo
            </h2>
            <p>
              Este site apresenta informações institucionais e comerciais sobre o modelo de licenciamento 1:1,
              comodato de equipamentos homologados e automação de controle de acesso Khroma.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-xl font-semibold" style={{ color: 'var(--ink-primary)' }}>
              2. Solicitações comerciais
            </h2>
            <p>
              O envio de formulário caracteriza solicitação de contato comercial e não constitui contratação
              automática, a qual depende de triagem, habilitação cadastral e instrumento contratual próprio.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-xl font-semibold" style={{ color: 'var(--ink-primary)' }}>
              3. Identificação do controlador
            </h2>
            <p>{controllerNotice}</p>
          </section>
        </article>
      </Container>
    </Section>
  );
}
