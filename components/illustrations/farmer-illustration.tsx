export default function FarmerIllustration() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 300 300"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Background */}
      <rect width="300" height="300" fill="#f0fdf4" rx="10" ry="10" />

      {/* Ground */}
      <rect x="0" y="220" width="300" height="80" fill="#bbf7d0" rx="0" ry="0" />

      {/* Farmer */}
      <g transform="translate(150, 180)">
        {/* Body */}
        <rect x="-25" y="-40" width="50" height="70" rx="10" ry="10" fill="#0c4a6e" />

        {/* Head */}
        <circle cx="0" cy="-60" r="25" fill="#fed7aa" />

        {/* Face */}
        <circle cx="-10" cy="-65" r="3" fill="#1e293b" />
        <circle cx="10" cy="-65" r="3" fill="#1e293b" />
        <path d="M-10,-50 Q0,-45 10,-50" fill="none" stroke="#1e293b" strokeWidth="2" />

        {/* Hat */}
        <path d="M-25,-75 L25,-75 L15,-85 L-15,-85 Z" fill="#ca8a04" />
        <path d="M-20,-75 L20,-75 L0,-100 Z" fill="#ca8a04" />

        {/* Arms */}
        <rect x="-60" y="-30" width="35" height="15" rx="5" ry="5" fill="#0c4a6e" transform="rotate(-20)" />
        <rect x="25" y="-30" width="35" height="15" rx="5" ry="5" fill="#0c4a6e" transform="rotate(20)" />

        {/* Hands */}
        <circle cx="-55" cy="-15" r="8" fill="#fed7aa" />
        <circle cx="55" cy="-15" r="8" fill="#fed7aa" />

        {/* Legs */}
        <rect x="-25" y="30" width="15" height="40" rx="5" ry="5" fill="#1e3a8a" />
        <rect x="10" y="30" width="15" height="40" rx="5" ry="5" fill="#1e3a8a" />

        {/* Feet */}
        <rect x="-30" y="70" width="25" height="10" rx="5" ry="5" fill="#7c2d12" />
        <rect x="5" y="70" width="25" height="10" rx="5" ry="5" fill="#7c2d12" />
      </g>

      {/* Farming tools */}
      <g transform="translate(70, 160)">
        <rect x="-5" y="-60" width="10" height="100" fill="#7c2d12" />
        <path d="M-20,-60 L20,-60 L0,-80 Z" fill="#a1a1aa" />
      </g>

      <g transform="translate(230, 160)">
        <rect x="-5" y="-60" width="10" height="100" fill="#7c2d12" />
        <rect x="-25" y="-70" width="50" height="10" fill="#a1a1aa" />
        <path d="M-25,-70 L-15,-60 L-25,-60 Z" fill="#a1a1aa" />
        <path d="M25,-70 L15,-60 L25,-60 Z" fill="#a1a1aa" />
      </g>

      {/* Sun */}
      <circle cx="40" cy="40" r="20" fill="#fde68a" />
      <circle cx="40" cy="40" r="15" fill="#fef3c7" />

      {/* Clouds */}
      <g transform="translate(230, 50)">
        <circle cx="0" cy="0" r="10" fill="white" />
        <circle cx="10" cy="0" r="15" fill="white" />
        <circle cx="20" cy="0" r="10" fill="white" />
      </g>

      {/* Plants */}
      <g transform="translate(40, 220)">
        <rect x="-2" y="0" width="4" height="15" fill="#65a30d" />
        <path d="M0,0 Q-8,-8 -4,-15" fill="none" stroke="#65a30d" strokeWidth="3" />
        <path d="M0,0 Q8,-8 4,-15" fill="none" stroke="#65a30d" strokeWidth="3" />
        <path d="M0,-5 Q-6,-8 -2,-20" fill="none" stroke="#65a30d" strokeWidth="2" />
        <path d="M0,-5 Q6,-8 2,-20" fill="none" stroke="#65a30d" strokeWidth="2" />
      </g>

      <g transform="translate(260, 220)">
        <rect x="-2" y="0" width="4" height="15" fill="#65a30d" />
        <path d="M0,0 Q-8,-8 -4,-15" fill="none" stroke="#65a30d" strokeWidth="3" />
        <path d="M0,0 Q8,-8 4,-15" fill="none" stroke="#65a30d" strokeWidth="3" />
        <path d="M0,-5 Q-6,-8 -2,-20" fill="none" stroke="#65a30d" strokeWidth="2" />
        <path d="M0,-5 Q6,-8 2,-20" fill="none" stroke="#65a30d" strokeWidth="2" />
      </g>
    </svg>
  )
}
