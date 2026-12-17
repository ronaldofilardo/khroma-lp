import { FAQ_CONSUMER_ENTRIES } from '@/content/consumer-faq-table-content';
import { FAQ_B2B_ENTRIES } from '@/content/faq-b2b-content';
import { FAQ_GESTOR_ENTRIES } from '@/content/gestor-content';
import {
  HARDWARE_CATALOG_ENTRIES,
  formatCommercialModelsLabel,
} from '@/content/hardware-catalog-content';
import { HOME_FAQ_ENTRIES } from '@/content/home-faq-content';
import { ROLE_COMPARISON_ROWS } from '@/content/home-hub-content';
import { KHROMA_ONE_SEGMENTS } from '@/content/khroma-one-solutions-content';
import {
  CRM_BASE_PRODUCT,
  SERVICE_CATEGORIES,
} from '@/content/services-catalog-content';
import { SITE_CONFIG, buildCanonicalUrl } from '@/lib/site-config';
import { getAllKnowledgeDocs } from '@/modules/knowledge/knowledge-loader';
import { DEFINED_TERMS } from './defined-terms-data';
import type { FaqEntry } from './graph-b2b-builder';

function formatFaqSection(heading: string, entries: readonly FaqEntry[]): string {
  const blocks = entries.map((entry) => `### ${entry.question}\n${entry.answer}`);
  return `## ${heading}\n\n${blocks.join('\n\n')}`;
}

function formatServicesSection(): string {
  const groupsText = SERVICE_CATEGORIES.map((group) => {
    const lines = group.entries.map(
      (entry) => `- **${entry.code} — ${entry.name}** (${entry.audience}): ${entry.summary} *(${entry.mediaNote})*`,
    );
    return `### ${group.title}\n${lines.join('\n')}`;
  });
  return `## Catálogo de Serviços (${CRM_BASE_PRODUCT.code} + Parceiros)\n- **${CRM_BASE_PRODUCT.code} — ${CRM_BASE_PRODUCT.name}:** ${CRM_BASE_PRODUCT.summary}\n\n${groupsText.join('\n\n')}`;
}

function formatHardwareSection(): string {
  const lines = HARDWARE_CATALOG_ENTRIES.map(
    (entry) =>
      `- **${entry.code} — ${entry.name}** [${entry.pdfGroup} · ${formatCommercialModelsLabel(entry.commercialModels)}]: ${entry.summary} Vínculo: ${entry.mandatoryServices}. Compatibilidade: ${entry.optionalCompatibility}.`,
  );
  return `## Catálogo de Equipamentos KHROMA Indústria\n${lines.join('\n')}`;
}

function formatSolutionsSection(): string {
  const groups = KHROMA_ONE_SEGMENTS.map(
    (segmentGroup) => `### ${segmentGroup.title}\n${segmentGroup.entries.map((label) => `- ${label}`).join('\n')}`,
  );
  return `## Soluções KHROMA ONE (${buildCanonicalUrl('/solucoes')})\n${groups.join('\n\n')}`;
}

export function buildLlmsFullContent(): string {
  const rolesLines = ROLE_COMPARISON_ROWS.map((row) => `- **${row.code}:** ${row.name} — ${row.primaryColumn} (${row.secondaryColumn}).`);
  const glossaryLines = DEFINED_TERMS.map((term) => `- **${term.name}:** ${term.description}`);
  const knowledgeSections = getAllKnowledgeDocs().map(
    (doc) => `### ${doc.title}\nFonte canônica: ${buildCanonicalUrl(`/conhecimento/${doc.slug}`)}\n\n${doc.markdown.trim()}`,
  );

  const sections = [
    `# ${SITE_CONFIG.brandName} — Especificação Completa para Agentes de IA (llms-full.txt)\n\n> ${SITE_CONFIG.tagline}. Idioma: ${SITE_CONFIG.locale}. URL Canônica: ${SITE_CONFIG.canonicalUrl}. CRM Autenticado: ${SITE_CONFIG.crmUrl}.`,
    `## Separação dos 3 Públicos na Rede KHROMA\n${rolesLines.join('\n')}`,
    `## Arquitetura de Dados e Política Comercial\n- **Isolamento de Mídia no CRM:** o CRM administrativo KHROMA (parte do pacote ORBITAL) não trafega, captura nem armazena fotos ou vídeos; processa apenas sinais lógicos (ONLINE, OFFLINE, ERROR, ACCESS_GRANTED) para liberar a operação aos parceiros.\n- **Serviços com Imagem e Vídeo:** portaria inteligente, vigilância colaborativa, LPR, biometria facial e analíticos operam com áudio, imagem e vídeo na camada operacional dos parceiros credenciados sob LGPD.\n- **Autonomia de Preços:** a KHROMA não expõe preços finais na Landing Page porque cada Integrador define livremente o valor repassado à sua carteira de clientes.\n- **Modelos Comerciais KHROMA Indústria:** equipamentos físicos operam em comercialização, locação ou comodato (24, 36 ou 48 meses para parceiros elegíveis) conforme cada equipamento.`,
    formatServicesSection(),
    formatSolutionsSection(),
    formatHardwareSection(),
    `## Glossário Técnico (${buildCanonicalUrl('/glossario')})\n${glossaryLines.join('\n')}`,
    formatFaqSection('Perguntas Frequentes — Ecossistema KHROMA & Co. (/)', HOME_FAQ_ENTRIES),
    formatFaqSection('Perguntas Frequentes — Master e Distribuidores (/para-gestores)', FAQ_GESTOR_ENTRIES),
    formatFaqSection('Perguntas Frequentes — Integradores (/para-integradores)', FAQ_B2B_ENTRIES),
    formatFaqSection('Perguntas Frequentes — Clientes Finais (/para-clientes)', FAQ_CONSUMER_ENTRIES),
    `## Base de Conhecimento Técnica Completa (${buildCanonicalUrl('/conhecimento')})\n\n${knowledgeSections.join('\n\n---\n\n')}`,
    `## Rotas Canônicas\n- ${buildCanonicalUrl('/')}\n- ${buildCanonicalUrl('/para-clientes')}\n- ${buildCanonicalUrl('/parceiros')}\n- ${buildCanonicalUrl('/solucoes')}\n- ${buildCanonicalUrl('/equipamentos')}\n- ${buildCanonicalUrl('/para-gestores')}\n- ${buildCanonicalUrl('/para-integradores')}\n- ${buildCanonicalUrl('/servicos')}\n- ${buildCanonicalUrl('/conhecimento')}\n- ${buildCanonicalUrl('/glossario')}\n- ${buildCanonicalUrl('/sitemap.xml')}`,
  ];

  return `${sections.join('\n\n')}\n`;
}
