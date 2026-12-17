import Image from 'next/image';
import type { BusinessAreaCard } from '@/content/home-hub-content';
import { ActionLink } from '@/design-system';
import { BusinessAreaConnector } from './BusinessAreaConnector';
import { resolveAreaVisualSpec } from './business-area-visual-specs';

function splitAreaTitle(title: string): readonly [string, string] {
  const spaceIndex = title.indexOf(' ');
  if (spaceIndex === -1) return [title, ''];
  return [title.slice(0, spaceIndex), title.slice(spaceIndex + 1)];
}

interface BusinessAreaCardItemProps {
  areaEntry: BusinessAreaCard;
  showConnector: boolean;
}

export function BusinessAreaCardItem({ areaEntry, showConnector }: BusinessAreaCardItemProps) {
  const visualSpec = resolveAreaVisualSpec(areaEntry.id);
  const [leadWord, tailText] = splitAreaTitle(areaEntry.title);

  return (
    <div className="relative flex flex-col">
      <article
        className="group relative flex h-full flex-col justify-between border px-5 pb-6 pt-10 transition-colors duration-200 hover:border-[var(--brand-violet)]"
        style={{
          backgroundColor: 'var(--surface-panel-deep)',
          borderColor: 'var(--border-glass)',
          borderRadius: 'var(--radius-md)',
        }}
      >
        <div
          aria-hidden="true"
          className="absolute -top-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-xl border"
          style={{
            backgroundColor: 'var(--surface-panel-badge)',
            borderColor: 'var(--border-glass-strong)',
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            {visualSpec.iconStrokes.map((segment, index) => (
              <path
                key={`${areaEntry.id}-icon-${index}`}
                d={segment.pathData}
                stroke={segment.accent ? 'var(--brand-gold)' : 'var(--ink-inverse)'}
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
          </svg>
        </div>

        <div className="flex flex-col items-center text-center">
          <h3 className="text-lg font-medium leading-snug tracking-tight">
            <span className="block" style={{ color: 'var(--brand-gold)' }}>
              {leadWord}
            </span>
            {tailText ? (
              <span className="block" style={{ color: 'var(--ink-inverse)' }}>
                {tailText}
              </span>
            ) : null}
          </h3>

          <div className="relative my-4 aspect-square w-full max-w-[210px] overflow-hidden [mask-image:radial-gradient(circle_at_center,black_62%,transparent_98%)]">
            <Image
              src={visualSpec.imageSrc}
              alt={visualSpec.alt}
              fill
              sizes="(min-width: 1024px) 220px, (min-width: 640px) 45vw, 85vw"
              className="object-contain transition-transform duration-500 group-hover:scale-[1.04]"
            />
          </div>

          <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-inverse-muted)' }}>
            {areaEntry.summary}
          </p>
        </div>

        <div className="mt-6 flex justify-center">
          <ActionLink href={areaEntry.href} variant="secondary" surface="dark" ariaLabel={`Ver frente ${areaEntry.title}`}>
            Ver frente
          </ActionLink>
        </div>
      </article>

      {showConnector ? <BusinessAreaConnector /> : null}
    </div>
  );
}
