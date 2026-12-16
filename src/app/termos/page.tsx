import { Container, Section } from '@/design-system';
import { SITE_CONFIG, getSiteEntityProfile } from '@/lib/site-config';
import { buildPageMetadata } from '@/modules/seo/metadata-builder';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'Termos de Uso | KHROMA & Co.',
  description:
    'Condições gerais de navegação, escopo institucional e solicitação de atendimento na página oficial.',
  routePath: '/termos',
  indexable: false,
});

export default function TermsPage() {
  const entity = getSiteEntityProfile();
  const controllerNotice =
    entity.legalName && entity.taxId
      ? `Controlador responsável: ${entity.legalName}, CNPJ ${entity.taxId}${entity.address ? `, ${entity.address}` : ''}.`
      : 'Controlador: KHROMA & Co. — informações societárias completas disponibilizadas nos instrumentos contratuais específicos de cada adesão.';

  return (
    <div className="khroma-editorial-light" style={{ colorScheme: 'light' }}>
      <Section ariaLabel="Termos de Uso">
        <Container>
          <article className="max-w-3xl space-y-6 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-accent)' }}>
              Condições Institucionais · {SITE_CONFIG.brandName}
            </p>
            <h1 className="text-3xl font-medium" style={{ color: 'var(--ink-primary)' }}>
              Termos de Uso — {SITE_CONFIG.brandName}
            </h1>
          <section className="space-y-2">
            <h2 className="text-xl font-semibold" style={{ color: 'var(--ink-primary)' }}>
              1. Escopo informativo
            </h2>
            <p>
              Este site apresenta informações institucionais e comerciais sobre as soluções tecnológicas KHROMA ONE,
              os equipamentos físicos KHROMA Indústria (em comercialização, locação ou comodato conforme aplicável) e
              a rede de parceiros ORBITAL.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-xl font-semibold" style={{ color: 'var(--ink-primary)' }}>
              2. Solicitações comerciais
            </h2>
            <p>
              O envio de formulário caracteriza solicitação de contato comercial e não constitui contratação automática,
              a qual depende de triagem, habilitação cadastral e instrumento contratual próprio.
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
    </div>
  );
}
