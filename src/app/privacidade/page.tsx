import { Container, Section } from '@/design-system';
import { SITE_CONFIG, getSiteEntityProfile } from '@/lib/site-config';
import { buildPageMetadata } from '@/modules/seo/metadata-builder';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'Política de Privacidade | KHROMA & Co.',
  description:
    'Diretrizes de tratamento de dados pessoais, finalidade comercial e conformidade LGPD da plataforma.',
  routePath: '/privacidade',
  indexable: false,
});

export default function PrivacyPage() {
  const entity = getSiteEntityProfile();
  const dpoNotice = entity.dpoContact
    ? `Solicitações de acesso, correção ou eliminação de dados devem ser encaminhadas ao Encarregado (DPO): ${entity.dpoContact}.`
    : 'Solicitações de acesso, correção ou eliminação de dados pessoais (LGPD) podem ser protocoladas diretamente pelos canais oficiais da KHROMA & Co.';

  return (
    <div className="khroma-editorial-light" style={{ colorScheme: 'light' }}>
      <Section ariaLabel="Política de Privacidade">
        <Container>
          <article className="max-w-3xl space-y-6 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-accent)' }}>
              Governança de Dados · LGPD
            </p>
            <h1 className="text-3xl font-medium" style={{ color: 'var(--ink-primary)' }}>
              Política de Privacidade — {SITE_CONFIG.brandName}
            </h1>
          <section className="space-y-2">
            <h2 className="text-xl font-semibold" style={{ color: 'var(--ink-primary)' }}>
              1. Dados coletados e finalidade
            </h2>
            <p>
              Coletamos os dados informados nos formulários de contato: nome completo, e-mail, telefone com DDD,
              segmento de interesse ou perfil de atuação, empresa ou condomínio (ou razão social), cidade e estado,
              CPF ou CNPJ (na parceria ORBITAL), região pretendida, experiência no setor e descrição opcional, além
              da página de origem e parâmetros de campanha (UTM), para triagem e atendimento regional pela KHROMA &amp;
              Co. ou parceiro credenciado.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-xl font-semibold" style={{ color: 'var(--ink-primary)' }}>
              2. Destino e armazenamento
            </h2>
            <p>
              A Landing Page não mantém banco de dados próprio. As informações são transmitidas via servidor para o
              CRM KHROMA sob criptografia e trilha de auditoria.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-xl font-semibold" style={{ color: 'var(--ink-primary)' }}>
              3. Cookies e rastreadores
            </h2>
            <p>
              Esta versão não utiliza cookies de publicidade nem ferramentas de rastreamento de terceiros.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-xl font-semibold" style={{ color: 'var(--ink-primary)' }}>
              4. Direitos do titular (LGPD)
            </h2>
            <p>{dpoNotice}</p>
          </section>
          </article>
        </Container>
      </Section>
    </div>
  );
}
