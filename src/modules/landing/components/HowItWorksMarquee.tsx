'use client';

import { useState } from 'react';
import type { HowItWorksStep } from '@/content/how-it-works-b2b-content';
import { HowItWorksStepCard } from './HowItWorksStepCard';

interface HowItWorksMarqueeProps {
  steps: readonly HowItWorksStep[];
}

export function HowItWorksMarquee({ steps }: HowItWorksMarqueeProps) {
  const [isPaused, setIsPaused] = useState(false);
  const totalSteps = steps.length;

  return (
    <div
      className={`khroma-marquee-viewport flex flex-col justify-between overflow-hidden py-7 ${isPaused ? 'khroma-marquee-paused' : ''}`}
      style={{
        backgroundColor: 'var(--surface-obsidian)',
        border: 'var(--border-frame) solid var(--border-obsidian)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <div className="flex items-center justify-between gap-3 px-5 pb-4 sm:px-7 sm:pb-5">
        <span className="text-xs font-medium tracking-wide" style={{ color: 'var(--brand-gold)' }}>
          Jornada operacional
        </span>
        <button
          type="button"
          aria-pressed={isPaused}
          onClick={() => setIsPaused((previous) => !previous)}
          className="inline-flex min-h-[36px] cursor-pointer items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors hover:border-[var(--brand-violet)]"
          style={{
            borderColor: 'var(--border-obsidian)',
            backgroundColor: 'var(--surface-obsidian-elevated)',
            color: 'var(--ink-inverse-muted)',
          }}
        >
          {isPaused ? 'Retomar rolagem' : 'Pausar rolagem'}
        </button>
      </div>
      <div className="khroma-marquee-mask overflow-hidden">
        <div className="khroma-marquee-track">
          <ol className="flex gap-4 pr-4">
            {steps.map((step) => (
              <li key={step.stepNumber} className="flex">
                <HowItWorksStepCard step={step} totalSteps={totalSteps} />
              </li>
            ))}
          </ol>
          <div aria-hidden="true" data-marquee-clone="true" className="flex gap-4 pr-4">
            {steps.map((step) => (
              <HowItWorksStepCard key={`dup-${step.stepNumber}`} step={step} totalSteps={totalSteps} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
