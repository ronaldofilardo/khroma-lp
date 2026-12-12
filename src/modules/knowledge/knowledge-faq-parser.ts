export interface KnowledgeFaqEntry {
  question: string;
  answer: string;
}

function cleanFaqText(rawText: string): string {
  return rawText
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractKnowledgeFaqs(markdown: string): readonly KnowledgeFaqEntry[] {
  const sectionMatch = markdown.match(/^##\s+Perguntas Frequentes\b[^\r\n]*/m);
  if (!sectionMatch || sectionMatch.index === undefined) {
    return [];
  }
  const sectionStart = sectionMatch.index + sectionMatch[0].length;
  const remaining = markdown.slice(sectionStart);
  const nextSectionMatch = remaining.match(/\r?\n##\s+/);
  const faqBody = nextSectionMatch ? remaining.slice(0, nextSectionMatch.index) : remaining;
  const questionBlocks = faqBody.split(/\r?\n###\s+/).slice(1);

  return questionBlocks
    .map((blockText) => {
      const lines = blockText.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
      const question = cleanFaqText(lines[0] ?? '');
      const answer = cleanFaqText(lines.slice(1).join(' '));
      return { question, answer };
    })
    .filter((entry) => entry.question.length > 0 && entry.answer.length > 0);
}
