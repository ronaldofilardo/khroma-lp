import type { HowItWorksContent } from '@/content/how-it-works-b2b-content';
import { Container, Section } from '@/design-system';

interface HowItWorksSectionProps {
  id?: string;
  content: HowItWorksContent;
}

export function HowItWorksSection({ id, content }: HowItWorksSectionProps) {
  return (
    <Section id={id} ariaLabel={content.questionHeading}>
      <Container>
        <div className="space-y-8">
          <div className="max-w-3xl space-y-4">
            <h2 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
              {content.questionHeading}
            </h2>
            <p className="text-base leading-relaxed sm:text-lg" style={{ color: 'var(--ink-secondary)' }}>
              {content.directAnswer}
            </p>
          </div>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {content.steps.map((step) => (
              <li
                key={step.stepNumber}
                className="border p-5"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderColor: 'var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <span className="text-xs font-bold tracking-wider" style={{ color: 'var(--surface-accent)' }}>
                  ETAPA {step.stepNumber}
                </span>
                <h3 className="mt-2 text-base font-semibold" style={{ color: 'var(--ink-primary)' }}>
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
