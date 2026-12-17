'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Container, Section } from '@/design-system';
import type { CatalogCardEntry } from './CatalogGridSection';

interface HardwareFilingDeckSectionProps {
  id?: string;
  title: string;
  subtitle: string;
  entries: readonly CatalogCardEntry[];
}

const VERTICAL_SCRIM = 'linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.75) 100%)';
const HORIZONTAL_SCRIM = 'linear-gradient(90deg, rgba(0,0,0,0.35) 0%, transparent 50%, rgba(0,0,0,0.35) 100%)';
const HINT_STYLE = { borderColor: 'var(--border-glass-strong)', backgroundColor: 'var(--surface-scrim-strong)', color: 'var(--ink-inverse-muted)' } as const;
const BADGE_STYLE = { borderColor: 'var(--border-glass)', backgroundColor: 'var(--surface-scrim-strong)', color: 'var(--ink-inverse-soft)' } as const;

export function HardwareFilingDeckSection({ id, title, subtitle, entries }: HardwareFilingDeckSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Section id={id} tone="dark" reveal ariaLabel={title}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden" style={{ backgroundColor: 'var(--surface-obsidian)' }}>
        <Image src="/images/khroma-equipamentos-showroom.jpg" alt="" fill sizes="100vw" className="object-cover object-left opacity-95 lg:object-center" />
        <div className="absolute inset-0" style={{ background: VERTICAL_SCRIM }} />
        <div className="absolute inset-0" style={{ background: HORIZONTAL_SCRIM }} />
      </div>

      <div className="relative z-10">
        <Container>
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl" style={{ color: 'var(--ink-inverse)' }}>{title}</h2>
            <p className="text-base leading-relaxed" style={{ color: 'var(--ink-inverse-soft)' }}>{subtitle}</p>
          </div>

          <div className="mt-8 grid items-start gap-8 lg:min-h-[480px] lg:grid-cols-12">
            <div className="flex min-h-[160px] items-end sm:min-h-[220px] lg:col-span-7 lg:min-h-[440px]">
              <p className="inline-flex rounded-full border px-3.5 py-1.5 text-xs backdrop-blur-sm" style={HINT_STYLE}>
                <span className="lg:hidden">Toque em uma ficha para ver detalhes</span>
                <span className="hidden lg:inline">Passe o cursor ou selecione uma ficha para ver detalhes</span>
              </p>
            </div>

            <ul className="flex flex-col lg:col-span-5" aria-label="Fichas de equipamentos">
              {entries.map((entry, index) => {
                const isActive = index === activeIndex;
                const stateClass = isActive
                  ? 'scale-[1.01] border-[var(--brand-violet)] bg-[var(--surface-scrim-strong)] backdrop-blur-[3px] lg:-translate-x-2 lg:scale-[1.02]'
                  : 'border-[var(--border-glass-strong)] bg-[var(--surface-scrim-soft)] backdrop-blur-[2px] hover:border-[var(--brand-lilac)]';
                return (
                  <li key={entry.code} className={index > 0 ? '-mt-2' : ''} style={{ zIndex: isActive ? 20 : index + 1 }}>
                    <button
                      type="button"
                      aria-expanded={isActive}
                      onMouseEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      onClick={() => setActiveIndex(index)}
                      className={`w-full cursor-pointer border px-5 py-3.5 text-left transition-[transform,border-color,background-color] duration-300 ease-out motion-reduce:transform-none motion-reduce:transition-none ${stateClass}`}
                      style={{ borderRadius: 'var(--radius-md)' }}
                    >
                      <span className="flex items-center justify-between gap-2 text-xs font-semibold">
                        <span className="whitespace-nowrap" style={{ color: 'var(--brand-lilac)' }}>{entry.code}</span>
                        <span className="rounded-full border px-2.5 py-0.5" style={BADGE_STYLE}>{entry.badge}</span>
                      </span>
                      <h3 className="mt-2 text-base font-semibold" style={{ color: 'var(--ink-inverse)' }}>{entry.name}</h3>
                      <span className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                        <span className="block overflow-hidden">
                          <span className="block pt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-inverse-soft)' }}>{entry.summary}</span>
                          {entry.detailLabel && entry.detailValue ? (
                            <span className="mt-2.5 block border-t pt-2 text-xs" style={{ borderColor: 'var(--border-glass)', color: 'var(--ink-inverse-soft)' }}>
                              <strong style={{ color: 'var(--brand-gold)' }}>{entry.detailLabel}:</strong> {entry.detailValue}
                            </span>
                          ) : null}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </Container>
      </div>
    </Section>
  );
}
