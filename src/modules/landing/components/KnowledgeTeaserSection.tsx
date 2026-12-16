import Link from 'next/link';
import type { KnowledgeTeaserContent } from '@/content/knowledge-teasers-content';
import { Container, Section } from '@/design-system';

interface KnowledgeTeaserSectionProps {
  content: KnowledgeTeaserContent;
  tone?: 'default' | 'muted';
}

export function KnowledgeTeaserSection({ content, tone = 'default' }: KnowledgeTeaserSectionProps) {
  return (
    <Section tone={tone} ariaLabel={content.title}>
      <Container>
        <div className="mx-auto max-w-3xl space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
              {content.title}
            </h2>
            <p className="text-base" style={{ color: 'var(--ink-secondary)' }}>
              Guias complementares com detalhamento técnico, exemplos práticos e respostas rápidas.
            </p>
          </div>
          <ul className="space-y-4">
            {content.links.map((entry) => (
              <li
                key={entry.href}
                className="border p-5"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderColor: 'var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <Link
                  href={entry.href}
                  className="text-base font-semibold underline"
                  style={{ color: 'var(--ink-accent)' }}
                >
                  {entry.label}
                </Link>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {entry.note}
                </p>
              </li>
            ))}
          </ul>
          <p className="text-sm font-semibold">
            <Link href="/conhecimento" className="underline" style={{ color: 'var(--ink-accent)' }}>
              Ver todos os guias da Base de Conhecimento
            </Link>
          </p>
        </div>
      </Container>
    </Section>
  );
}
