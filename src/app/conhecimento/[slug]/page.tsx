import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container, Section } from '@/design-system';
import { getAllKnowledgeDocs, getKnowledgeDocBySlug } from '@/modules/knowledge/knowledge-loader';
import { JsonLdScript } from '@/modules/seo/JsonLdScript';
import { buildKnowledgeDocGraph } from '@/modules/seo/graph-catalog-builder';
import { buildPageMetadata } from '@/modules/seo/metadata-builder';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return getAllKnowledgeDocs().map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getKnowledgeDocBySlug(slug);
  if (!doc) {
    return {};
  }
  return buildPageMetadata({
    title: `${doc.title} | Khroma`,
    description: doc.description,
    routePath: `/conhecimento/${doc.slug}`,
    indexable: true,
  });
}

export default async function KnowledgeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getKnowledgeDocBySlug(slug);
  if (!doc) {
    notFound();
  }

  const relatedDocs = getAllKnowledgeDocs()
    .filter((candidate) => candidate.slug !== doc.slug)
    .slice(0, 3);

  return (
    <>
      <JsonLdScript
        graph={buildKnowledgeDocGraph({
          slug: doc.slug,
          title: doc.title,
          description: doc.description,
          dateModified: doc.lastModified.toISOString(),
        })}
      />
      <Section ariaLabel={doc.title}>
        <Container>
          <article className="mx-auto max-w-3xl space-y-8">
            <nav aria-label="Trilha de navegação" className="text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
              <Link href="/">Khroma</Link> / <Link href="/conhecimento">Base de Conhecimento</Link> /{' '}
              <span style={{ color: 'var(--ink-primary)' }}>{doc.title}</span>
            </nav>
            <header className="space-y-3 border-b pb-6" style={{ borderColor: 'var(--border-subtle)' }}>
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--surface-accent)' }}>
                Guia Técnico · Equipe Khroma
              </p>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
                {doc.title}
              </h1>
              <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                Atualizado em {doc.lastModified.toLocaleDateString('pt-BR', { timeZone: 'UTC' })}
              </p>
            </header>

            <div
              className="space-y-5 text-base"
              style={{ color: 'var(--ink-secondary)' }}
              dangerouslySetInnerHTML={{ __html: doc.html }}
            />

            <aside className="border-t pt-6 space-y-3" style={{ borderColor: 'var(--border-subtle)' }}>
              <h2 className="text-base font-semibold" style={{ color: 'var(--ink-primary)' }}>
                Veja também
              </h2>
              <ul className="flex flex-wrap gap-4 text-sm underline" style={{ color: 'var(--surface-accent)' }}>
                <li><Link href="/servicos">Catálogo de Serviços</Link></li>
                <li><Link href="/equipamentos">Equipamentos em Comodato</Link></li>
                <li><Link href="/glossario">Glossário Técnico</Link></li>
                {relatedDocs.map((entry) => (
                  <li key={entry.slug}>
                    <Link href={`/conhecimento/${entry.slug}`}>{entry.title}</Link>
                  </li>
                ))}
              </ul>
            </aside>
          </article>
        </Container>
      </Section>
    </>
  );
}
