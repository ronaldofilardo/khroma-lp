export function BusinessAreaConnector() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-8 top-1/2 z-20 hidden h-56 w-8 -translate-y-1/2 lg:block"
    >
      <svg viewBox="0 0 32 220" fill="none" className="h-full w-full overflow-visible">
        <path
          d="M0 44 H11 V98 H22 V128 H32"
          stroke="var(--brand-lilac)"
          strokeOpacity="0.45"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M0 44 H11 V98 H22 V128 H32"
          className="khroma-svg-dash"
          stroke="var(--brand-violet)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M0 176 H11 V118 H22 V88 H32"
          stroke="var(--brand-gold)"
          strokeOpacity="0.55"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="11" cy="70" r="2.2" fill="var(--brand-lilac)" />
        <circle cx="22" cy="110" r="2.4" fill="var(--brand-gold)" />
        <circle cx="11" cy="150" r="2.2" fill="var(--brand-gold)" />
      </svg>
    </div>
  );
}

export function BusinessAreasCircuitBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-25">
      <svg
        viewBox="0 0 1200 600"
        preserveAspectRatio="none"
        fill="none"
        className="h-full w-full"
      >
        <path
          d="M0 110 H96 L128 142 H210 M1200 120 H1090 L1056 154 H970 M0 490 H110 L144 456 H240 M1200 470 H1075 L1042 436 H940"
          stroke="rgba(196, 193, 212, 0.35)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <circle cx="210" cy="142" r="3" fill="var(--brand-violet)" />
        <circle cx="970" cy="154" r="3" fill="var(--brand-gold)" />
        <circle cx="240" cy="456" r="3" fill="var(--brand-gold)" />
        <circle cx="940" cy="436" r="3" fill="var(--brand-lilac)" />
      </svg>
    </div>
  );
}
