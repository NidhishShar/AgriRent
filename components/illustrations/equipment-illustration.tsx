export default function EquipmentIllustration() {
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
      <rect x="0" y="250" width="400" height="50" fill="#bbf7d0" rx="0" ry="0" />

      {/* Tractor */}
      <g transform="translate(100, 200) scale(0.8)">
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
      </g>

      {/* Harvester */}
      <g transform="translate(300, 200) scale(0.7)">
        {/* Main body */}
        <rect x="-60" y="-60" width="120" height="50" rx="5" fill="#dc2626" />

        {/* Cabin */}
        <rect x="20" y="-100" width="40" height="40" rx="5" fill="#dc2626" />
        <rect x="25" y="-90" width="30" height="25" rx="3" fill="#60a5fa" />

        {/* Harvester front */}
        <path d="M-70,-40 L-120,-10 L-120,10 L-60,10 L-60,-40 Z" fill="#fbbf24" />
        <rect x="-110" y="-5" width="40" height="10" fill="#fbbf24" />
        <rect x="-100" y="-5" width="5" height="10" fill="#1e293b" />
        <rect x="-90" y="-5" width="5" height="10" fill="#1e293b" />
        <rect x="-80" y="-5" width="5" height="10" fill="#1e293b" />

        {/* Wheels */}
        <circle cx="-30" cy="10" r="20" fill="#1e293b" />
        <circle cx="-30" cy="10" r="15" fill="#475569" />
        <circle cx="-30" cy="10" r="7" fill="#94a3b8" />

        <circle cx="30" cy="10" r="20" fill="#1e293b" />
        <circle cx="30" cy="10" r="15" fill="#475569" />
        <circle cx="30" cy="10" r="7" fill="#94a3b8" />

        <circle cx="70" cy="10" r="20" fill="#1e293b" />
        <circle cx="70" cy="10" r="15" fill="#475569" />
        <circle cx="70" cy="10" r="7" fill="#94a3b8" />
      </g>

      {/* Plough */}
      <g transform="translate(200, 260) scale(0.8)">
        {/* Handle */}
        <rect x="-5" y="-80" width="10" height="80" fill="#7c2d12" />

        {/* Plough blade */}
        <path d="M-30,0 L30,0 L20,-20 L-20,-20 Z" fill="#a1a1aa" />
        <path d="M-20,-20 L20,-20 L0,-40 Z" fill="#a1a1aa" />
      </g>

      {/* Sun */}
      <circle cx="350" cy="50" r="25" fill="#fde68a" />
      <circle cx="350" cy="50" r="20" fill="#fef3c7" />

      {/* Clouds */}
      <g transform="translate(100, 60)">
        <circle cx="0" cy="0" r="15" fill="white" />
        <circle cx="15" cy="0" r="20" fill="white" />
        <circle cx="30" cy="0" r="15" fill="white" />
      </g>

      {/* Title */}
      <g transform="translate(200, 30)">
        <rect x="-120" y="-20" width="240" height="40" rx="10" fill="#16a34a" />
        <text x="0" y="5" textAnchor="middle" fill="white" fontWeight="bold" fontSize="16">
          Farming Equipment
        </text>
      </g>
    </svg>
  )
}
