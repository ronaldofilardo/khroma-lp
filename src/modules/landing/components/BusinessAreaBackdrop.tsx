import { AREA_BACKDROP_SPECS } from './business-area-backdrop-paths';

interface BusinessAreaBackdropProps {
  areaId: string;
}

export function BusinessAreaBackdrop({ areaId }: BusinessAreaBackdropProps) {
  const spec = AREA_BACKDROP_SPECS[areaId] ?? AREA_BACKDROP_SPECS.residenciais;
  if (!spec) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="khroma-svg-pulse absolute -bottom-10 -right-10 h-44 w-44 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(117, 100, 207, 0.14) 0%, transparent 70%)',
        }}
      />
      <svg
        viewBox="0 0 220 180"
        fill="none"
        className="absolute -bottom-2 -right-2 h-44 w-52 opacity-[0.26] transition-opacity duration-300 group-hover:opacity-[0.48]"
      >
        {spec.basePaths.map((pathSegment, index) => (
          <path
            key={`base-${index}`}
            d={pathSegment}
            stroke="var(--brand-gold)"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
        {spec.accentPaths.map((pathSegment, index) => (
          <path
            key={`accent-${index}`}
            d={pathSegment}
            className="khroma-svg-dash"
            stroke="var(--brand-lilac)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
        <g className={spec.animationClass}>
          {spec.circles.map((circle, index) => (
            <circle
              key={`circle-${index}`}
              cx={circle.cx}
              cy={circle.cy}
              r={circle.radius}
              stroke={circle.stroke}
              strokeWidth="1.5"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
