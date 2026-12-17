import type { HowItWorksStep } from '@/content/how-it-works-b2b-content';

interface HowItWorksStepCardProps {
  step: HowItWorksStep;
  totalSteps: number;
}

export function HowItWorksStepCard({ step, totalSteps }: HowItWorksStepCardProps) {
  const stepIndex = Number.parseInt(step.stepNumber, 10) || 1;
  const progressPercent = Math.round((stepIndex / Math.max(totalSteps, 1)) * 100);
  const formattedTotal = String(totalSteps).padStart(2, '0');

  return (
    <div
      className="flex w-[270px] shrink-0 flex-col justify-between p-5"
      style={{
        backgroundColor: 'var(--surface-obsidian-elevated)',
        border: 'var(--border-frame) solid var(--border-obsidian)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium tracking-wide" style={{ color: 'var(--brand-lilac)' }}>
            Etapa {step.stepNumber}
          </span>
          <span className="font-mono text-[11px]" style={{ color: 'var(--brand-gold)' }}>
            {step.stepNumber}/{formattedTotal}
          </span>
        </div>
        <div
          className="mt-2.5 h-1 w-full overflow-hidden rounded-full"
          style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: `${progressPercent}%`,
              background: 'var(--gradient-brand-purple)',
            }}
          />
        </div>
        <h3 className="mt-4 text-base font-semibold" style={{ color: 'var(--ink-inverse)' }}>
          {step.title}
        </h3>
      </div>
      <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--ink-inverse-muted)' }}>
        {step.description}
      </p>
    </div>
  );
}
