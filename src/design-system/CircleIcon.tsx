export type CircleIconName = 'arrows' | 'layers' | 'shield' | 'cpu' | 'network' | 'building';

interface CircleIconProps {
  name: CircleIconName;
  size?: number;
  tone?: 'light' | 'dark' | 'accent';
}

const ICON_PATHS: Record<CircleIconName, readonly string[]> = {
  arrows: ['M7.5 8l4 4-4 4', 'M12.5 8l4 4-4 4'],
  layers: ['M12 5l7 3.5-7 3.5-7-3.5L12 5z', 'M5 12l7 3.5 7-3.5', 'M5 15.5l7 3.5 7-3.5'],
  shield: ['M12 4.5l6 2.4v4.6c0 4-2.6 6.8-6 8-3.4-1.2-6-4-6-8V6.9l6-2.4z'],
  cpu: ['M8 8h8v8H8z', 'M10 5v3', 'M14 5v3', 'M10 16v3', 'M14 16v3', 'M5 10h3', 'M5 14h3', 'M16 10h3', 'M16 14h3'],
  network: ['M12 6a2 2 0 100 4 2 2 0 000-4z', 'M6.5 14.5a2 2 0 100 4 2 2 0 000-4z', 'M17.5 14.5a2 2 0 100 4 2 2 0 000-4z', 'M10.8 9.6L7.6 14.8', 'M13.2 9.6l3.2 5.2'],
  building: ['M7 19V6.5h10V19', 'M5 19h14', 'M10 10h1', 'M13 10h1', 'M10 13.5h1', 'M13 13.5h1'],
};

export function CircleIcon({ name, size = 36, tone = 'dark' }: CircleIconProps) {
  const strokeColor =
    tone === 'light' ? 'var(--ink-inverse)' : tone === 'accent' ? 'var(--ink-accent)' : 'var(--ink-primary)';
  const borderColor =
    tone === 'light' ? 'var(--border-obsidian)' : tone === 'accent' ? 'var(--ink-accent)' : 'var(--border-subtle)';

  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center rounded-full"
      style={{
        width: size,
        height: size,
        border: `var(--border-frame) solid ${borderColor}`,
      }}
    >
      <svg width={size * 0.52} height={size * 0.52} viewBox="0 0 24 24" fill="none">
        {ICON_PATHS[name].map((pathSegment, index) => (
          <path
            key={`${name}-${index}`}
            d={pathSegment}
            stroke={strokeColor}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </svg>
    </span>
  );
}
