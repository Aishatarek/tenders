/** Decorative: a tender document with ticked lines, and a gavel. */
export function HeroIllustration({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 260 200" className={className} fill="none">
      <ellipse cx="130" cy="182" rx="105" ry="10" fill="#d9d2fb" />
      <g transform="rotate(-6 100 100)">
        <rect x="48" y="20" width="120" height="152" rx="12" fill="#ffffff" stroke="#c9bff5" strokeWidth="2" />
        <rect x="66" y="40" width="54" height="8" rx="4" fill="#4a2fbd" />
        {[68, 96, 124].map((y) => (
          <g key={y}>
            <circle cx="72" cy={y} r="9" fill="#ebe7ff" />
            <path d={`M67 ${y} l4 4 l7 -8`} stroke="#4a2fbd" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="90" y={y - 4} width="58" height="8" rx="4" fill="#e2def6" />
          </g>
        ))}
      </g>
      <g transform="rotate(-35 190 120)">
        <rect x="158" y="84" width="66" height="30" rx="8" fill="#4a2fbd" />
        <rect x="150" y="80" width="12" height="38" rx="5" fill="#35208f" />
        <rect x="220" y="80" width="12" height="38" rx="5" fill="#35208f" />
        <rect x="186" y="112" width="10" height="60" rx="5" fill="#8b6df0" />
      </g>
      <rect x="150" y="168" width="84" height="12" rx="6" fill="#35208f" />
    </svg>
  );
}
