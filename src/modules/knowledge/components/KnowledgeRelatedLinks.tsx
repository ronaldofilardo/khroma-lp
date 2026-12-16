import Link from 'next/link';
import type { KnowledgeDocEntry } from '../knowledge-loader';

interface KnowledgeRelatedLinksProps {
  allDocs: readonly KnowledgeDocEntry[];
  currentSlug: string;
}

export function KnowledgeRelatedLinks({ allDocs, currentSlug }: KnowledgeRelatedLinksProps) {
  const currentIndex = allDocs.findIndex((candidate) => candidate.slug === currentSlug);
  const rotatedDocs =
    currentIndex >= 0
      ? [...allDocs.slice(currentIndex + 1), ...allDocs.slice(0, currentIndex)]
      : allDocs;
  const relatedDocs = rotatedDocs.slice(0, 3);

  return (
    <aside className="space-y-3 border-t pt-6" style={{ borderColor: 'var(--border-subtle)' }}>
      <h2 className="text-base font-semibold" style={{ color: 'var(--ink-primary)' }}>
        Veja também
      </h2>
      <ul className="flex flex-wrap gap-4 text-sm underline" style={{ color: 'var(--surface-accent)' }}>
        <li><Link href="/solucoes">Soluções KHROMA ONE</Link></li>
        <li><Link href="/equipamentos">Equipamentos | KHROMA Indústria</Link></li>
        <li><Link href="/parceiros">Parceiros ORBITAL</Link></li>
        <li><Link href="/servicos">Catálogo Técnico de Serviços</Link></li>
        <li><Link href="/glossario">Glossário Técnico</Link></li>
        {relatedDocs.map((entry) => (
          <li key={entry.slug}><Link href={`/conhecimento/${entry.slug}`}>{entry.title}</Link></li>
        ))}
      </ul>
    </aside>
  );
}
