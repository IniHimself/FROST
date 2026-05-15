export function Logo({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer hexagon border */}
      <path
        d="M50 5L90 27.5V72.5L50 95L10 72.5V27.5L50 5Z"
        stroke="#D4AF37"
        strokeWidth="2"
        fill="none"
      />
      {/* Inner hexagon */}
      <path
        d="M50 15L80 32.5V67.5L50 85L20 67.5V32.5L50 15Z"
        stroke="#D4AF37"
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />
      {/* Snowflake / Frost crystal center */}
      <g stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round">
        {/* Vertical line */}
        <line x1="50" y1="25" x2="50" y2="75" />
        {/* Horizontal line */}
        <line x1="25" y1="50" x2="75" y2="50" />
        {/* Diagonal lines */}
        <line x1="32" y1="32" x2="68" y2="68" />
        <line x1="68" y1="32" x2="32" y2="68" />
        {/* Small branches on vertical */}
        <line x1="50" y1="30" x2="42" y2="38" />
        <line x1="50" y1="30" x2="58" y2="38" />
        <line x1="50" y1="70" x2="42" y2="62" />
        <line x1="50" y1="70" x2="58" y2="62" />
        {/* Small branches on horizontal */}
        <line x1="30" y1="50" x2="38" y2="42" />
        <line x1="30" y1="50" x2="38" y2="58" />
        <line x1="70" y1="50" x2="62" y2="42" />
        <line x1="70" y1="50" x2="62" y2="58" />
      </g>
      {/* Center circle */}
      <circle cx="50" cy="50" r="6" fill="#D4AF37" />
      {/* Grape/Wine accent dots */}
      <circle cx="50" cy="35" r="2" fill="#D4AF37" />
      <circle cx="50" cy="65" r="2" fill="#D4AF37" />
      <circle cx="35" cy="50" r="2" fill="#D4AF37" />
      <circle cx="65" cy="50" r="2" fill="#D4AF37" />
    </svg>
  )
}
