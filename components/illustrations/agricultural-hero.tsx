export default function AgriculturalHeroIllustration() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 800 500"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Sky background */}
      <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#87CEEB" />
        <stop offset="100%" stopColor="#e0f2fe" />
      </linearGradient>
      <rect width="800" height="500" fill="url(#skyGradient)" />

      {/* Sun */}
      <circle cx="700" cy="80" r="60" fill="#fde68a" />
      <circle cx="700" cy="80" r="50" fill="#fef3c7" />

      {/* Distant mountains */}
      <path
        d="M0,200 L100,150 L200,180 L300,140 L400,190 L500,150 L600,170 L700,140 L800,180 L800,500 L0,500 Z"
        fill="#84cc16"
        opacity="0.5"
      />

      {/* Middle ground hills */}
      <path
        d="M0,250 L100,230 L200,260 L300,240 L400,270 L500,230 L600,250 L700,220 L800,240 L800,500 L0,500 Z"
        fill="#65a30d"
        opacity="0.7"
      />

      {/* Foreground fields - wheat field */}
      <rect x="0" y="300" width="800" height="200" fill="#eab308" />

      {/* Wheat stalks */}
      {Array.from({ length: 40 }).map((_, i) => (
        <g key={i} transform={`translate(${i * 20 + 10}, 300)`}>
          <line x1="0" y1="0" x2="0" y2="30" stroke="#854d0e" strokeWidth="2" />
          <path d="M0,0 L-5,-10 L0,-8 L5,-10 L0,0" fill="#facc15" />
          <path d="M0,-8 L-5,-18 L0,-16 L5,-18 L0,-8" fill="#facc15" />
          <path d="M0,-16 L-5,-26 L0,-24 L5,-26 L0,-16" fill="#facc15" />
        </g>
      ))}

      {/* Tractor in Ghibli style */}
      <g transform="translate(200, 350) scale(1.2)">
        {/* Tractor body */}
        <rect x="-40" y="-40" width="80" height="40" rx="5" fill="#16a34a" />
        <rect x="20" y="-60" width="40" height="30" rx="5" fill="#16a34a" />
        <rect x="30" y="-80" width="20" height="20" rx="5" fill="#16a34a" />

        {/* Cabin details */}
        <rect x="25" y="-55" width="30" height="20" rx="3" fill="#60a5fa" />
        <line x1="40" y1="-55" x2="40" y2="-35" stroke="#16a34a" strokeWidth="2" />

        {/* Front details */}
        <rect x="-50" y="-30" width="20" height="10" rx="2" fill="#fde68a" />
        <rect x="-50" y="-15" width="20" height="5" rx="2" fill="#fde68a" />

        {/* Wheels */}
        <circle cx="-30" cy="10" r="20" fill="#1e293b" />
        <circle cx="-30" cy="10" r="15" fill="#475569" />
        <circle cx="-30" cy="10" r="7" fill="#94a3b8" />

        <circle cx="40" cy="10" r="30" fill="#1e293b" />
        <circle cx="40" cy="10" r="22" fill="#475569" />
        <circle cx="40" cy="10" r="10" fill="#94a3b8" />

        {/* Farmer */}
        <circle cx="40" cy="-90" r="10" fill="#fed7aa" />
        <rect x="35" y="-80" width="10" height="15" fill="#0c4a6e" />
        <circle cx="35" cy="-85" r="2" fill="#1e293b" />
        <circle cx="45" cy="-85" r="2" fill="#1e293b" />
        <path d="M35,-80 Q40,-75 45,-80" fill="none" stroke="#1e293b" strokeWidth="1" />

        {/* Straw hat */}
        <ellipse cx="40" cy="-95" rx="15" ry="5" fill="#ca8a04" />
        <ellipse cx="40" cy="-100" rx="8" ry="3" fill="#ca8a04" />
      </g>

      {/* Farm house */}
      <g transform="translate(600, 320)">
        <rect x="-50" y="-70" width="100" height="70" fill="#fef3c7" />
        <polygon points="-60,-70 0,-120 60,-70" fill="#f59e0b" />
        <rect x="-15" y="-30" width="30" height="30" fill="#7c2d12" />
        <rect x="-40" y="-50" width="20" height="20" fill="#60a5fa" />
        <rect x="20" y="-50" width="20" height="20" fill="#60a5fa" />
        <rect x="-60" y="-10" width="120" height="10" fill="#7c2d12" />
      </g>

      {/* Trees */}
      <g transform="translate(500, 280)">
        <rect x="-5" y="0" width="10" height="30" fill="#854d0e" />
        <circle cx="0" cy="-20" r="25" fill="#65a30d" />
      </g>

      <g transform="translate(650, 290)">
        <rect x="-5" y="0" width="10" height="25" fill="#854d0e" />
        <circle cx="0" cy="-20" r="20" fill="#65a30d" />
      </g>

      {/* Clouds */}
      <g transform="translate(100, 100)">
        <circle cx="0" cy="0" r="20" fill="white" />
        <circle cx="20" cy="0" r="25" fill="white" />
        <circle cx="40" cy="0" r="20" fill="white" />
      </g>

      <g transform="translate(400, 80)">
        <circle cx="0" cy="0" r="25" fill="white" />
        <circle cx="25" cy="0" r="30" fill="white" />
        <circle cx="50" cy="0" r="25" fill="white" />
      </g>

      {/* Birds */}
      <path d="M250,120 Q260,110 270,120 Q280,110 290,120" fill="none" stroke="#1e293b" strokeWidth="2" />
      <path d="M300,100 Q310,90 320,100 Q330,90 340,100" fill="none" stroke="#1e293b" strokeWidth="2" />
    </svg>
  )
}
