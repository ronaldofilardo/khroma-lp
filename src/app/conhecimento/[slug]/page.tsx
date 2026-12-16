import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container, Section } from '@/design-system';
import { KnowledgeRelatedLinks } from '@/modules/knowledge/components/KnowledgeRelatedLinks';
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
  const hasBrand = doc.title.toUpperCase().includes('KHROMA');
  const suffixedTitle = `${doc.title} | KHROMA & Co.`;
  return buildPageMetadata({
    title: hasBrand || suffixedTitle.length > 60 ? doc.title : suffixedTitle,
    description: doc.description,
    routePath: `/conhecimento/${doc.slug}`,
    indexable: true,
    ogType: 'article',
    modifiedTime: doc.lastModified?.toISOString(),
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

  const allDocs = getAllKnowledgeDocs();

  return (
    <div className="khroma-editorial-light" style={{ colorScheme: 'light' }}>
      <JsonLdScript
        graph={buildKnowledgeDocGraph({
          slug: doc.slug,
          title: doc.title,
          description: doc.description,
          dateModified: doc.lastModified?.toISOString(),
          faqs: doc.faqs,
        })}
      />
      <Section ariaLabel={doc.title}>
        <Container>
          <article className="mx-auto max-w-3xl space-y-8">
            <nav aria-label="Trilha de navegação" className="text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
              <Link href="/">KHROMA &amp; Co.</Link> / <Link href="/conhecimento">Base de Conhecimento</Link> /{' '}
              <span style={{ color: 'var(--ink-primary)' }}>{doc.title}</span>
            </nav>
            <header className="space-y-3 border-b pb-6" style={{ borderColor: 'var(--border-subtle)' }}>
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-accent)' }}>
                Guia Técnico · Equipe KHROMA &amp; Co.
              </p>
              <h1 className="text-3xl font-medium tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
                {doc.title}
              </h1>
            </header>
            <div className="space-y-5 text-base" style={{ color: 'var(--ink-secondary)' }} dangerouslySetInnerHTML={{ __html: doc.html }} />
            <KnowledgeRelatedLinks allDocs={allDocs} currentSlug={doc.slug} />
          </article>
        </Container>
      </Section>
    </div>
  );
}
