import type { Metadata } from 'next';
import { Container, Section } from '@/design-system';
import { SITE_CONFIG, buildCanonicalUrl, getSiteEntityProfile } from '@/lib/site-config';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description: 'Diretrizes de tratamento de dados pessoais e conformidade LGPD da Khroma Landing Page.',
  alternates: { canonical: buildCanonicalUrl('/privacidade') },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  const entity = getSiteEntityProfile();
  const dpoNotice = entity.dpoContact
    ? `Solicitações de acesso, correção ou eliminação de dados devem ser encaminhadas ao Encarregado (DPO): ${entity.dpoContact}.`
    : 'Solicitações de acesso, correção ou eliminação de dados pessoais (LGPD) podem ser protocoladas diretamente pelos canais oficiais da Khroma.';

  return (
    <Section ariaLabel="Política de Privacidade">
      <Container>
        <article className="max-w-3xl space-y-6 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--surface-accent)' }}>
            Governança de Dados · LGPD
          </p>
          <h1 className="text-3xl font-bold" style={{ color: 'var(--ink-primary)' }}>
            Política de Privacidade — {SITE_CONFIG.brandName}
          </h1>
          <section className="space-y-2">
            <h2 className="text-xl font-semibold" style={{ color: 'var(--ink-primary)' }}>
              1. Dados coletados e finalidade
            </h2>
            <p>
              Esta página coleta exclusivamente os dados informados nos formulários de contato (nome, e-mail,
              telefone com DDD, perfil e mensagem opcional) para triagem comercial e atendimento regional
              pela equipe Khroma ou parceiro credenciado.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-xl font-semibold" style={{ color: 'var(--ink-primary)' }}>
              2. Destino e armazenamento
            </h2>
            <p>
              A Landing Page não mantém banco de dados próprio. As informações são transmitidas via servidor
              para o CRM Khroma sob criptografia e trilha de auditoria.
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
  );
}
