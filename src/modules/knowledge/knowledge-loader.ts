import fs from 'node:fs';
import path from 'node:path';
import { extractKnowledgeFaqs, type KnowledgeFaqEntry } from './knowledge-faq-parser';
import { KNOWLEDGE_MODULES, type KnowledgeModuleMeta } from './knowledge-registry';
import { renderKnowledgeMarkdown } from './markdown-renderer';

export interface KnowledgeDocEntry extends KnowledgeModuleMeta {
  readonly description: string;
  readonly lastModified: Date | null;
  readonly markdown: string;
  readonly html: string;
  readonly faqs: readonly KnowledgeFaqEntry[];
}

const KNOWLEDGE_DIR = path.join(process.cwd(), 'content', 'conhecimento');
const MAX_DESCRIPTION_LENGTH = 155;

function isSafeSlug(slug: string): boolean {
  return /^[a-z0-9-]+$/.test(slug);
}

function parseKnowledgeSource(rawContent: string): {
  body: string;
  lastModified: Date | null;
  frontmatterDescription: string | null;
} {
  const frontmatterMatch = rawContent.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  const frontmatter = frontmatterMatch?.[1] ?? '';
  const body = frontmatterMatch ? rawContent.slice(frontmatterMatch[0].length) : rawContent;
  const dateMatch = frontmatter.match(/^dateModified:\s*["']?(\d{4}-\d{2}-\d{2})["']?/m);
  const descMatch = frontmatter.match(/^description:\s*["']?(.+?)["']?\s*$/m);

  return {
    body,
    lastModified: dateMatch?.[1] ? new Date(`${dateMatch[1]}T00:00:00.000Z`) : null,
    frontmatterDescription: descMatch?.[1]?.trim() || null,
  };
}

function stripMarkdownMarks(rawText: string): string {
  return rawText.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim();
}

function truncateAtWord(text: string, maxLength = MAX_DESCRIPTION_LENGTH): string {
  if (text.length <= maxLength) {
    return text;
  }
  const slice = text.slice(0, maxLength - 1);
  const clauseBreak = Math.max(slice.lastIndexOf('; '), slice.lastIndexOf(', '), slice.lastIndexOf('. '));
  const lastSpace = slice.lastIndexOf(' ');
  const minimumCut = maxLength * 0.6;
  const cutIndex = clauseBreak > minimumCut ? clauseBreak : lastSpace;
  const trimmedBase = cutIndex > minimumCut ? slice.slice(0, cutIndex) : slice;
  return `${trimmedBase.replace(/[\s,;:.\-–—]+$/, '')}…`;
}

function buildKnowledgeDescription(
  frontmatterDescription: string | null,
  markdown: string,
  fallback: string,
): string {
  if (frontmatterDescription) {
    return truncateAtWord(frontmatterDescription);
  }
  const directMatch = markdown.match(/>\s*\*\*(?:Em resumo|Resposta Direta):\*\*\s*([^\r\n]+)/i);
  const candidate = directMatch?.[1] ? stripMarkdownMarks(directMatch[1]) : fallback;
  return truncateAtWord(candidate);
}

export function getKnowledgeDocBySlug(slug: string): KnowledgeDocEntry | null {
  if (!isSafeSlug(slug)) {
    return null;
  }
  const meta = KNOWLEDGE_MODULES.find((entry) => entry.slug === slug);
  if (!meta) {
    return null;
  }
  const resolvedPath = path.resolve(KNOWLEDGE_DIR, meta.fileName);
  if (!resolvedPath.startsWith(`${KNOWLEDGE_DIR}${path.sep}`) || !fs.existsSync(resolvedPath)) {
    return null;
  }
  const rawContent = fs.readFileSync(resolvedPath, 'utf8');
  const { body, lastModified, frontmatterDescription } = parseKnowledgeSource(rawContent);
  return {
    ...meta,
    description: buildKnowledgeDescription(frontmatterDescription, body, meta.summary),
    lastModified,
    markdown: body,
    html: renderKnowledgeMarkdown(body),
    faqs: extractKnowledgeFaqs(body),
  };
}

export function getAllKnowledgeDocs(): readonly KnowledgeDocEntry[] {
  return KNOWLEDGE_MODULES.map((entry) => getKnowledgeDocBySlug(entry.slug)).filter(
    (entry): entry is KnowledgeDocEntry => entry !== null,
  );
}
