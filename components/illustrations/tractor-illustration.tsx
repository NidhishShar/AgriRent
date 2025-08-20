export default function TractorIllustration() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 300"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Background */}
      <rect width="400" height="300" fill="#f0fdf4" rx="10" ry="10" />

      {/* Ground */}
      <rect x="0" y="220" width="400" height="80" fill="#bbf7d0" rx="10" ry="10" />

      {/* Tractor */}
      <g transform="translate(200, 200) scale(1.5)">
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

        {/* Exhaust */}
        <rect x="-45" y="-50" width="5" height="15" fill="#64748b" />
        <circle cx="-42.5" cy="-55" r="3" fill="#64748b" />
        <path d="M-45,-58 Q-42.5,-65 -40,-58" fill="none" stroke="#94a3b8" strokeWidth="1" />
        <path d="M-47,-60 Q-42.5,-70 -38,-60" fill="none" stroke="#94a3b8" strokeWidth="1" />
      </g>

      {/* Sun */}
      <circle cx="50" cy="50" r="30" fill="#fde68a" />
      <circle cx="50" cy="50" r="25" fill="#fef3c7" />

      {/* Clouds */}
      <g transform="translate(300, 70)">
        <circle cx="0" cy="0" r="15" fill="white" />
        <circle cx="15" cy="0" r="20" fill="white" />
        <circle cx="30" cy="0" r="15" fill="white" />
      </g>

      {/* Plants */}
      <g transform="translate(100, 220)">
        <rect x="-2" y="0" width="4" height="20" fill="#65a30d" />
        <path d="M0,0 Q-10,-10 -5,-20" fill="none" stroke="#65a30d" strokeWidth="3" />
        <path d="M0,0 Q10,-10 5,-20" fill="none" stroke="#65a30d" strokeWidth="3" />
        <path d="M0,-5 Q-8,-10 -3,-25" fill="none" stroke="#65a30d" strokeWidth="2" />
        <path d="M0,-5 Q8,-10 3,-25" fill="none" stroke="#65a30d" strokeWidth="2" />
      </g>

      <g transform="translate(350, 220)">
        <rect x="-2" y="0" width="4" height="15" fill="#65a30d" />
        <path d="M0,0 Q-8,-8 -4,-15" fill="none" stroke="#65a30d" strokeWidth="3" />
        <path d="M0,0 Q8,-8 4,-15" fill="none" stroke="#65a30d" strokeWidth="3" />
        <path d="M0,-5 Q-6,-8 -2,-20" fill="none" stroke="#65a30d" strokeWidth="2" />
        <path d="M0,-5 Q6,-8 2,-20" fill="none" stroke="#65a30d" strokeWidth="2" />
      </g>
    </svg>
  )
}
