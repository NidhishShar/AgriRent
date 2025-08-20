export default function FarmHeroIllustration() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 800 500"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Sky background */}
      <rect width="800" height="500" fill="#e0f2fe" />

      {/* Sun */}
      <circle cx="650" cy="100" r="60" fill="#fde68a" />
      <circle cx="650" cy="100" r="50" fill="#fef3c7" />

      {/* Distant hills */}
      <path d="M0,320 Q200,250 400,300 Q600,250 800,320 L800,500 L0,500 Z" fill="#a7f3d0" />

      {/* Middle ground hills */}
      <path d="M0,350 Q150,300 300,350 Q450,300 600,350 Q750,300 800,350 L800,500 L0,500 Z" fill="#86efac" />

      {/* Foreground fields */}
      <path d="M0,380 L800,380 L800,500 L0,500 Z" fill="#4ade80" />

      {/* Rice paddy fields */}
      <path d="M50,380 L750,380 L750,450 L50,450 Z" fill="#bbf7d0" stroke="#4ade80" strokeWidth="2" />
      <line x1="150" y1="380" x2="150" y2="450" stroke="#4ade80" strokeWidth="2" />
      <line x1="250" y1="380" x2="250" y2="450" stroke="#4ade80" strokeWidth="2" />
      <line x1="350" y1="380" x2="350" y2="450" stroke="#4ade80" strokeWidth="2" />
      <line x1="450" y1="380" x2="450" y2="450" stroke="#4ade80" strokeWidth="2" />
      <line x1="550" y1="380" x2="550" y2="450" stroke="#4ade80" strokeWidth="2" />
      <line x1="650" y1="380" x2="650" y2="450" stroke="#4ade80" strokeWidth="2" />

      {/* Farm house */}
      <rect x="100" y="280" width="120" height="100" fill="#fef3c7" />
      <polygon points="100,280 160,220 220,280" fill="#f59e0b" />
      <rect x="140" y="330" width="40" height="50" fill="#7c2d12" />
      <rect x="120" y="300" width="20" height="20" fill="#60a5fa" />
      <rect x="180" y="300" width="20" height="20" fill="#60a5fa" />

      {/* Tractor */}
      <g transform="translate(500, 350) scale(0.8)">
        {/* Tractor body */}
        <rect x="60" y="40" width="80" height="40" rx="5" fill="#16a34a" />
        <rect x="120" y="20" width="40" height="30" rx="5" fill="#16a34a" />
        <rect x="130" y="0" width="20" height="20" rx="5" fill="#16a34a" />

        {/* Wheels */}
        <circle cx="70" cy="90" r="30" fill="#1e293b" />
        <circle cx="70" cy="90" r="20" fill="#475569" />
        <circle cx="70" cy="90" r="10" fill="#94a3b8" />

        <circle cx="150" cy="90" r="40" fill="#1e293b" />
        <circle cx="150" cy="90" r="30" fill="#475569" />
        <circle cx="150" cy="90" r="15" fill="#94a3b8" />

        {/* Farmer */}
        <circle cx="140" cy="10" r="10" fill="#fed7aa" />
        <rect x="135" y="20" width="10" height="15" fill="#0c4a6e" />
      </g>

      {/* Trees */}
      <g transform="translate(650, 320)">
        <rect x="-5" y="0" width="10" height="30" fill="#854d0e" />
        <circle cx="0" cy="-10" r="20" fill="#65a30d" />
      </g>

      <g transform="translate(700, 330)">
        <rect x="-5" y="0" width="10" height="25" fill="#854d0e" />
        <circle cx="0" cy="-10" r="15" fill="#65a30d" />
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
