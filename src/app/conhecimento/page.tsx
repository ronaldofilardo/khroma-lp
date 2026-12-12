import Link from 'next/link';
import { ActionLink, Container, Section } from '@/design-system';
import { getAllKnowledgeDocs } from '@/modules/knowledge/knowledge-loader';
import { JsonLdScript } from '@/modules/seo/JsonLdScript';
import { buildKnowledgeHubGraph } from '@/modules/seo/graph-catalog-builder';
import { buildPageMetadata } from '@/modules/seo/metadata-builder';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'Base de Conhecimento Técnica | KHROMA & Co.',
  description:
    'Módulos técnicos sobre comodato em 24, 36 ou 48 meses, licenciamento 1:1, segurança LGPD, soluções e equipamentos KHROMA Indústria.',
  routePath: '/conhecimento',
  indexable: true,
});

export default function KnowledgeHubPage() {
  const docs = getAllKnowledgeDocs();

  return (
    <>
      <JsonLdScript graph={buildKnowledgeHubGraph()} />
      <Section ariaLabel="Base de Conhecimento Técnica KHROMA & Co.">
        <Container>
          <div className="mx-auto max-w-4xl space-y-8">
            <header className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--surface-accent)' }}>
                Guias técnicos · KHROMA &amp; Co.
              </p>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
                Base de Conhecimento Técnica KHROMA &amp; Co.
              </h1>
              <p className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Especificações públicas sobre cadeia hierárquica, comodato por S/N, segurança LGPD e arquitetura do CRM,
                serviços operacionais executados pelos parceiros e hardware homologado.
              </p>
              <div className="flex flex-wrap gap-3">
                <ActionLink href="/solucoes" variant="secondary">
                  KHROMA One
                </ActionLink>
                <ActionLink href="/equipamentos" variant="secondary">
                  KHROMA Indústria
                </ActionLink>
                <ActionLink href="/parceiros" variant="secondary">
                  Parceiros ORBITAL
                </ActionLink>
                <ActionLink href="/servicos" variant="secondary">
                  Catálogo de Serviços
                </ActionLink>
                <ActionLink href="/glossario" variant="secondary">
                  Glossário Técnico
                </ActionLink>
              </div>
            </header>

            <div className="grid gap-4">
              {docs.map((doc) => (
                <article
                  key={doc.slug}
                  className="border p-5"
                  style={{
                    backgroundColor: 'var(--surface-card)',
                    borderColor: 'var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <Link href={`/conhecimento/${doc.slug}`} className="block space-y-1.5">
                    <h2 className="text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      {doc.title}
                    </h2>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {doc.description}
                    </p>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
