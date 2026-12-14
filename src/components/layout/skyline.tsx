/** Decorative city skyline for the sidebar footer. */
export function Skyline({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 90"
      preserveAspectRatio="xMidYMax meet"
      className={className}
      fill="none"
    >
      <g fill="#d9d2fb">
        <rect x="8" y="46" width="26" height="44" rx="2" />
        <rect x="40" y="26" width="30" height="64" rx="2" />
        <rect x="104" y="36" width="28" height="54" rx="2" />
        <rect x="168" y="30" width="30" height="60" rx="2" />
        <rect x="204" y="52" width="28" height="38" rx="2" />
      </g>
      <g fill="#b8abf2">
        <rect x="76" y="12" width="22" height="78" rx="2" />
        <rect x="138" y="52" width="24" height="38" rx="2" />
      </g>
      <g fill="#ffffff" opacity="0.9">
        <rect x="46" y="34" width="5" height="5" />
        <rect x="58" y="34" width="5" height="5" />
        <rect x="46" y="48" width="5" height="5" />
        <rect x="58" y="48" width="5" height="5" />
        <rect x="81" y="22" width="5" height="5" />
        <rect x="90" y="22" width="5" height="5" />
        <rect x="81" y="38" width="5" height="5" />
        <rect x="90" y="38" width="5" height="5" />
        <rect x="110" y="44" width="5" height="5" />
        <rect x="120" y="44" width="5" height="5" />
        <rect x="174" y="38" width="5" height="5" />
        <rect x="186" y="38" width="5" height="5" />
      </g>
    </svg>
  );
}
