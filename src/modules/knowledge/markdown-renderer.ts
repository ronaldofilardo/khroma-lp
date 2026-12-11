import { renderInlineMarkdown } from './markdown-inline';

function splitTableCells(rowLine: string): string[] {
  return rowLine
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function isTableSeparator(rowLine: string): boolean {
  return /^\|[\s:|-]+\|$/.test(rowLine.trim());
}

function renderTableBlock(lines: readonly string[]): string {
  const headerCells = splitTableCells(lines[0] ?? '');
  const bodyLines = lines.slice(isTableSeparator(lines[1] ?? '') ? 2 : 1);
  const headHtml = headerCells
    .map((cell) => `<th scope="col" class="px-4 py-2.5 text-left font-semibold">${renderInlineMarkdown(cell)}</th>`)
    .join('');
  const rowsHtml = bodyLines
    .map((line) => {
      const cells = splitTableCells(line)
        .map((cell) => `<td class="border-t px-4 py-2.5" style="border-color: var(--border-subtle)">${renderInlineMarkdown(cell)}</td>`)
        .join('');
      return `<tr>${cells}</tr>`;
    })
    .join('');

  return `<div class="overflow-x-auto border" style="border-color: var(--border-subtle); border-radius: var(--radius-md)"><table class="w-full border-collapse text-sm"><thead style="background-color: var(--surface-accent); color: var(--ink-inverse)"><tr>${headHtml}</tr></thead><tbody>${rowsHtml}</tbody></table></div>`;
}

function renderListBlock(lines: readonly string[], ordered: boolean): string {
  const tag = ordered ? 'ol' : 'ul';
  const listClass = ordered ? 'list-decimal space-y-2 pl-6' : 'list-disc space-y-2 pl-6';
  const itemsHtml = lines
    .map((line) => line.replace(/^(\d+\.|-|\*)\s+/, ''))
    .map((text) => `<li>${renderInlineMarkdown(text)}</li>`)
    .join('');
  return `<${tag} class="${listClass}">${itemsHtml}</${tag}>`;
}

function renderBlock(rawBlock: string): string {
  const trimmed = rawBlock.trim();
  if (!trimmed || trimmed.startsWith('# ')) {
    return '';
  }
  if (trimmed.startsWith('## ')) {
    return `<h2 class="pt-4 text-2xl font-bold" style="color: var(--ink-primary)">${renderInlineMarkdown(trimmed.slice(3))}</h2>`;
  }
  if (trimmed.startsWith('### ')) {
    return `<h3 class="pt-2 text-lg font-semibold" style="color: var(--ink-primary)">${renderInlineMarkdown(trimmed.slice(4))}</h3>`;
  }
  if (trimmed.startsWith('> ')) {
    const quoteText = trimmed.replace(/^>\s?/gm, '');
    return `<blockquote class="border-l-4 p-4 text-sm leading-relaxed" style="background-color: var(--surface-muted); border-color: var(--surface-accent); border-radius: var(--radius-sm)">${renderInlineMarkdown(quoteText)}</blockquote>`;
  }
  const lines = trimmed.split(/\r?\n/);
  if (lines.every((line) => line.trim().startsWith('|'))) {
    return renderTableBlock(lines);
  }
  if (lines.every((line) => /^\d+\.\s+/.test(line.trim()))) {
    return renderListBlock(lines, true);
  }
  if (lines.every((line) => /^[-*]\s+/.test(line.trim()))) {
    return renderListBlock(lines, false);
  }
  return `<p class="leading-relaxed">${renderInlineMarkdown(lines.join(' '))}</p>`;
}

export function renderKnowledgeMarkdown(markdown: string): string {
  return markdown
    .split(/\r?\n\s*\r?\n/)
    .map(renderBlock)
    .filter((fragment) => fragment.length > 0)
    .join('\n');
}
