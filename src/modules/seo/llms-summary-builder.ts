import {
  COMODATO_TERMS_LABEL,
  HARDWARE_CATALOG_ENTRIES,
} from '@/content/hardware-catalog-content';
import { ROLE_COMPARISON_ROWS } from '@/content/home-hub-content';
import { SERVICE_CATEGORIES } from '@/content/services-catalog-content';
import { SITE_CONFIG, buildCanonicalUrl } from '@/lib/site-config';
import { getAllKnowledgeDocs } from '@/modules/knowledge/knowledge-loader';

export function buildLlmsSummaryContent(): string {
  const rolesTable = ROLE_COMPARISON_ROWS.map(
    (row) => `| **${row.code}** | ${row.name} | ${row.primaryColumn} (${row.secondaryColumn}) |`,
  ).join('\n');
  const serviceSummary = SERVICE_CATEGORIES.flatMap((group) =>
    group.entries.map((entry) => `${entry.name} (${entry.code})`),
  ).join(', ');
  const hardwareSummary = HARDWARE_CATALOG_ENTRIES.map(
    (entry) => `${entry.name} (${entry.code})`,
  ).join(', ');
  const knowledgeLinks = getAllKnowledgeDocs()
    .map((doc) => `- [${doc.title}](${buildCanonicalUrl(`/conhecimento/${doc.slug}`)})`)
    .join('\n');

  const blocks = [
    `# ${SITE_CONFIG.brandName}`,
    `> Ecossistema de tecnologia conectando parceiros Master, Integradores (ORBITAL), soluções KHROMA ONE, equipamentos KHROMA Indústria e Clientes Finais (Condomínios, Residências, Empresas, Indústrias, Comércios e Propriedades rurais).`,
    `## Visão Geral e Alcance\n- **Atuação:** Nacional (Brasil, idioma \`${SITE_CONFIG.locale}\`), com encaminhamento regional por DDD.\n- **URL Canônica:** ${SITE_CONFIG.canonicalUrl}\n- **Plataforma Autenticada:** ${SITE_CONFIG.crmUrl}`,
    `## Quem Faz o Quê na Rede KHROMA\n| Papel | Foco Principal | Relação Comercial e Acesso |\n| :--- | :--- | :--- |\n${rolesTable}`,
    `## Modelo Comercial e Política de Dados\n- **Modelos Comerciais de Equipamentos:** a KHROMA Indústria opera comercialização, locação ou comodato (${COMODATO_TERMS_LABEL}) conforme o equipamento e o projeto; na ponta, o parceiro regional define a proposta ao cliente final.\n- **Ciclo do Integrador (sem saldo pré-pago):** 1ª licença cheia na ativação, 2ª cobrança com acerto proporcional ao dia de vencimento escolhido e recorrência mensal a partir da 3ª; cobrança por cliente via Canal Próprio ou gateway Asaas integrado.\n- **CRM no Pacote ORBITAL:** o CRM KHROMA integra a estrutura operacional do pacote de parceria ORBITAL, sem oferta como produto isolado.\n- **Isolamento de Mídia no CRM:** o CRM gerencia cadastros, estoque e sinais de liberação; áudio, vídeo e analíticos operam na infraestrutura dos parceiros credenciados sob LGPD.`,
    `## Portfólio Verificável\n- **Serviços (KHROMA ONE / Catálogo):** ${serviceSummary}.\n- **Equipamentos (KHROMA Indústria):** ${hardwareSummary}.`,
    `## Páginas e Base de Conhecimento Canônica\n- [Início — KHROMA & Co.](${buildCanonicalUrl('/')})\n- [Clientes — Relacionamento e Conversão](${buildCanonicalUrl('/para-clientes')})\n- [Parceiros — Ecossistema ORBITAL](${buildCanonicalUrl('/parceiros')})\n- [Soluções — KHROMA ONE](${buildCanonicalUrl('/solucoes')})\n- [Equipamentos — KHROMA Indústria](${buildCanonicalUrl('/equipamentos')})\n- [Para Master e Distribuidores](${buildCanonicalUrl('/para-gestores')})\n- [Para Integradores](${buildCanonicalUrl('/para-integradores')})\n- [Catálogo Técnico de Serviços](${buildCanonicalUrl('/servicos')})\n- [Base de Conhecimento Técnica](${buildCanonicalUrl('/conhecimento')})\n- [Glossário Técnico](${buildCanonicalUrl('/glossario')})\n- [Sitemap XML](${buildCanonicalUrl('/sitemap.xml')})\n- [Manifesto Completo (llms-full.txt)](${buildCanonicalUrl('/llms-full.txt')})\n\n### Guias de Conhecimento\n${knowledgeLinks}`,
  ];

  return `${blocks.join('\n\n')}\n`;
}
