export function escapeHtml(rawText: string): string {
  return rawText
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderSafeLink(label: string, rawHref: string): string {
  if (!/^(\/|https?:\/\/)/.test(rawHref)) {
    return label;
  }
  return `<a href="${rawHref}" class="underline" style="color: var(--surface-accent)">${label}</a>`;
}

export function renderInlineMarkdown(rawLine: string): string {
  const escaped = escapeHtml(rawLine);
  return escaped
    .replace(/`([^`]+)`/g, '<code class="rounded px-1.5 py-0.5 font-mono text-xs" style="background-color: var(--surface-muted)">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong style="color: var(--ink-primary)">$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_full, label: string, href: string) =>
      renderSafeLink(label, href),
    );
}
