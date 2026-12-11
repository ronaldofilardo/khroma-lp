import {
  COMODATO_TERMS_LABEL,
  HARDWARE_CATALOG_ENTRIES,
} from '@/content/hardware-catalog-content';
import { ROLE_COMPARISON_ROWS } from '@/content/home-hub-content';
import { SERVICE_CATEGORIES } from '@/content/services-catalog-content';
import { SITE_CONFIG, buildCanonicalUrl } from '@/lib/site-config';
import { getAllKnowledgeDocs } from '@/modules/knowledge/knowledge-loader';

function resolveLatestKnowledgeDate(): string {
  const docs = getAllKnowledgeDocs();
  const latestTimestamp = docs.reduce(
    (highest, doc) => Math.max(highest, doc.lastModified.getTime()),
    new Date('2026-12-11T00:00:00.000Z').getTime(),
  );
  return new Date(latestTimestamp).toISOString().slice(0, 10);
}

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
    `> Plataforma de portaria inteligente, controle de acesso, câmeras, totens e analíticos de IA conectando Gestores regionais, Integradores e Clientes Finais (Residências, Condomínios, Empresas e Indústrias).`,
    `## Visão Geral e Alcance\n- **Atuação:** Nacional (Brasil, idioma \`${SITE_CONFIG.locale}\`), com encaminhamento regional por DDD.\n- **URL Canônica:** ${SITE_CONFIG.canonicalUrl}\n- **Plataforma Autenticada:** ${SITE_CONFIG.crmUrl}`,
    `## Quem Faz o Quê na Rede Khroma\n| Papel | Foco Principal | Relação Comercial e Acesso |\n| :--- | :--- | :--- |\n${rolesTable}`,
    `## Modelo Comercial e Política de Dados\n- **Comodato B2B vs. Licença Mensal:** o comodato de equipamentos (${COMODATO_TERMS_LABEL}) ocorre entre Khroma e Integrador; o cliente final não paga comodato, mas sim uma recorrência mensal ao integrador pela licença de uso dos equipamentos e serviços.\n- **Ciclo do Integrador (sem saldo pré-pago):** 1ª licença cheia na ativação, 2ª cobrança com acerto proporcional ao dia de vencimento escolhido e recorrência mensal a partir da 3ª; cobrança por cliente via Canal Próprio ou gateway Asaas integrado.\n- **Autonomia Comercial:** a Khroma não publica preços finais na Landing Page porque cada Integrador define livremente o valor cobrado de sua carteira.\n- **Isolamento de Mídia no CRM:** o CRM gerencia cadastros, estoque e sinais de liberação; áudio, vídeo e analíticos operam na infraestrutura dos parceiros credenciados sob LGPD.`,
    `## Portfólio Verificável\n- **Serviços:** ${serviceSummary}.\n- **Equipamentos em Comodato (${COMODATO_TERMS_LABEL} para Integradores):** ${hardwareSummary}.`,
    `## Páginas e Base de Conhecimento Canônica\n- [Hub Institucional Khroma](${buildCanonicalUrl('/')})\n- [Para Gestores e Distribuidores](${buildCanonicalUrl('/para-gestores')})\n- [Para Integradores](${buildCanonicalUrl('/para-integradores')})\n- [Para Clientes Finais (Residências, Condomínios, Empresas e Indústrias)](${buildCanonicalUrl('/para-clientes')})\n- [Catálogo de Serviços](${buildCanonicalUrl('/servicos')})\n- [Equipamentos em Comodato](${buildCanonicalUrl('/equipamentos')})\n- [Base de Conhecimento Técnica](${buildCanonicalUrl('/conhecimento')})\n- [Glossário Técnico](${buildCanonicalUrl('/glossario')})\n- [Sitemap XML](${buildCanonicalUrl('/sitemap.xml')})\n- [Manifesto Completo (llms-full.txt)](${buildCanonicalUrl('/llms-full.txt')})\n\n### Guias de Conhecimento\n${knowledgeLinks}`,
    `Última atualização: ${resolveLatestKnowledgeDate()}`,
  ];

  return `${blocks.join('\n\n')}\n`;
}
