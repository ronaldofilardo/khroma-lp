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

export function HardwareFilingDeckSection({ id, title, subtitle, entries }: HardwareFilingDeckSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Section id={id} tone="dark" reveal ariaLabel={title}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-black">
        <Image src="/images/khroma-equipamentos-showroom.jpg" alt="" fill sizes="100vw" className="object-cover object-left opacity-95 lg:object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/15 to-black/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/35" />
      </div>

      <div className="relative z-10">
        <Container>
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl" style={{ color: 'var(--ink-inverse)' }}>
              {title}
            </h2>
            <p className="text-base leading-relaxed" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
              {subtitle}
            </p>
          </div>

          <div className="mt-8 grid items-start gap-8 lg:min-h-[480px] lg:grid-cols-12">
            <div className="flex min-h-[160px] items-end sm:min-h-[220px] lg:col-span-7 lg:min-h-[440px]">
              <p className="inline-flex rounded-full border border-white/20 bg-black/65 px-3.5 py-1.5 text-xs backdrop-blur-sm" style={{ color: 'var(--ink-inverse-muted)' }}>
                <span className="lg:hidden">Toque em uma ficha para ver detalhes</span>
                <span className="hidden lg:inline">Passe o cursor sobre uma ficha para ver detalhes</span>
              </p>
            </div>

            <div className="flex flex-col lg:col-span-5" role="list" aria-label="Fichas de equipamentos">
              {entries.map((entry, index) => {
                const isActive = index === activeIndex;
                const stateStyle = isActive
                  ? 'scale-[1.01] border-[var(--brand-violet)] bg-[rgba(10,9,18,0.62)] backdrop-blur-[3px] lg:-translate-x-2 lg:scale-[1.02]'
                  : 'border-white/20 bg-[rgba(10,9,18,0.44)] backdrop-blur-[2px] hover:border-[var(--brand-lilac)]';
                return (
                  <article
                    key={entry.code}
                    role="listitem"
                    tabIndex={0}
                    aria-expanded={isActive}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    className={`cursor-pointer border px-5 py-3.5 outline-none transition-all duration-300 ease-out motion-reduce:transform-none motion-reduce:transition-none ${index > 0 ? '-mt-2' : ''} ${stateStyle}`}
                    style={{ zIndex: isActive ? 20 : index + 1, borderRadius: 'var(--radius-md)' }}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                      <span className="whitespace-nowrap" style={{ color: 'var(--brand-lilac)' }}>
                        {entry.code}
                      </span>
                      <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 text-white/90">
                        {entry.badge}
                      </span>
                    </div>

                    <div className={`grid transition-all duration-300 ease-out motion-reduce:transition-none ${isActive ? 'mt-3 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                      <div className="overflow-hidden">
                        <h3 className="text-base font-semibold" style={{ color: 'var(--ink-inverse)' }}>
                          {entry.name}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                          {entry.summary}
                        </p>
                        {entry.detailLabel && entry.detailValue ? (
                          <p className="mt-2.5 border-t border-white/15 pt-2 text-xs" style={{ color: 'rgba(255, 255, 255, 0.88)' }}>
                            <strong style={{ color: 'var(--brand-gold)' }}>{entry.detailLabel}:</strong> {entry.detailValue}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Container>
      </div>
    </Section>
  );
}
