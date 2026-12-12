export function OrbitalDiagramSvg() {
  return (
    <div
      className="flex items-center justify-center border p-6"
      style={{
        backgroundColor: 'var(--surface-card)',
        borderColor: 'var(--border-subtle)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <svg
        viewBox="0 0 360 360"
        className="h-auto w-full max-w-sm"
        role="img"
        aria-label="Diagrama orbital concêntrico ORBITAL: KHROMA no núcleo, Master na órbita interna, Integrador na intermediária e Cliente na órbita externa"
      >
        <circle cx="180" cy="180" r="158" fill="none" stroke="var(--border-subtle)" strokeWidth="1.5" strokeDasharray="5 5" />
        <circle cx="180" cy="180" r="118" fill="none" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="5 5" />
        <circle cx="180" cy="180" r="78" fill="none" stroke="var(--surface-accent)" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="180" cy="180" r="42" fill="var(--surface-accent)" />
        <text x="180" y="185" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink-inverse)">
          KHROMA
        </text>
        <circle cx="242" cy="132" r="14" fill="var(--surface-accent)" />
        <circle cx="110" cy="152" r="14" fill="var(--surface-accent)" />
        <circle cx="180" cy="258" r="14" fill="var(--surface-accent)" />
        <circle cx="294" cy="160" r="9" fill="var(--border-strong)" />
        <circle cx="92" cy="260" r="9" fill="var(--border-strong)" />
        <circle cx="132" cy="72" r="9" fill="var(--border-strong)" />
        <circle cx="180" cy="22" r="6" fill="var(--ink-secondary)" />
        <circle cx="338" cy="180" r="6" fill="var(--ink-secondary)" />
        <circle cx="22" cy="180" r="6" fill="var(--ink-secondary)" />
        <circle cx="180" cy="338" r="6" fill="var(--ink-secondary)" />
      </svg>
    </div>
  );
}
