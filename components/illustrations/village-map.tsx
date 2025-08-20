export default function VillageMapIllustration() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 600 400"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Map background */}
      <rect width="600" height="400" fill="#e0f2fe" rx="10" ry="10" />

      {/* Madhya Pradesh outline - simplified representation */}
      <path
        d="M100,100 L200,80 L300,50 L400,70 L500,100 L520,200 L500,300 L400,330 L300,350 L200,320 L100,300 L80,200 Z"
        fill="#bbf7d0"
        stroke="#16a34a"
        strokeWidth="3"
      />

      {/* District boundaries */}
      <path d="M100,100 L300,200 L100,300" fill="none" stroke="#16a34a" strokeWidth="2" strokeDasharray="5,5" />
      <path d="M300,50 L300,350" fill="none" stroke="#16a34a" strokeWidth="2" strokeDasharray="5,5" />
      <path d="M300,200 L520,200" fill="none" stroke="#16a34a" strokeWidth="2" strokeDasharray="5,5" />
      <path d="M400,70 L400,330" fill="none" stroke="#16a34a" strokeWidth="2" strokeDasharray="5,5" />

      {/* District labels */}
      <g transform="translate(200, 150)">
        <circle cx="0" cy="0" r="30" fill="#ffffff" fillOpacity="0.7" />
        <text x="0" y="5" textAnchor="middle" fill="#166534" fontWeight="bold" fontSize="12">
          Indore
        </text>
      </g>

      <g transform="translate(350, 120)">
        <circle cx="0" cy="0" r="30" fill="#ffffff" fillOpacity="0.7" />
        <text x="0" y="5" textAnchor="middle" fill="#166534" fontWeight="bold" fontSize="12">
          Bhopal
        </text>
      </g>

      <g transform="translate(450, 250)">
        <circle cx="0" cy="0" r="30" fill="#ffffff" fillOpacity="0.7" />
        <text x="0" y="5" textAnchor="middle" fill="#166534" fontWeight="bold" fontSize="12">
          Jabalpur
        </text>
      </g>

      <g transform="translate(200, 250)">
        <circle cx="0" cy="0" r="30" fill="#ffffff" fillOpacity="0.7" />
        <text x="0" y="5" textAnchor="middle" fill="#166534" fontWeight="bold" fontSize="12">
          Gwalior
        </text>
      </g>

      {/* Villages */}
      <g transform="translate(180, 180)">
        <circle cx="0" cy="0" r="5" fill="#ef4444" />
        <text x="10" y="5" fill="#166534" fontSize="10">
          Simrol
        </text>
      </g>

      <g transform="translate(220, 170)">
        <circle cx="0" cy="0" r="5" fill="#ef4444" />
        <text x="10" y="5" fill="#166534" fontSize="10">
          Mhow
        </text>
      </g>

      <g transform="translate(360, 150)">
        <circle cx="0" cy="0" r="5" fill="#ef4444" />
        <text x="10" y="5" fill="#166534" fontSize="10">
          Berasia
        </text>
      </g>

      <g transform="translate(340, 140)">
        <circle cx="0" cy="0" r="5" fill="#ef4444" />
        <text x="10" y="5" fill="#166534" fontSize="10">
          Misrod
        </text>
      </g>

      <g transform="translate(430, 230)">
        <circle cx="0" cy="0" r="5" fill="#ef4444" />
        <text x="10" y="5" fill="#166534" fontSize="10">
          Patan
        </text>
      </g>

      <g transform="translate(470, 270)">
        <circle cx="0" cy="0" r="5" fill="#ef4444" />
        <text x="10" y="5" fill="#166534" fontSize="10">
          Sihora
        </text>
      </g>

      <g transform="translate(180, 230)">
        <circle cx="0" cy="0" r="5" fill="#ef4444" />
        <text x="10" y="5" fill="#166534" fontSize="10">
          Dabra
        </text>
      </g>

      <g transform="translate(220, 270)">
        <circle cx="0" cy="0" r="5" fill="#ef4444" />
        <text x="10" y="5" fill="#166534" fontSize="10">
          Morar
        </text>
      </g>

      {/* Compass */}
      <g transform="translate(520, 80)">
        <circle cx="0" cy="0" r="20" fill="white" stroke="#16a34a" strokeWidth="2" />
        <path d="M0,-15 L0,15" stroke="#16a34a" strokeWidth="2" />
        <path d="M-15,0 L15,0" stroke="#16a34a" strokeWidth="2" />
        <text x="0" y="-5" textAnchor="middle" fill="#166534" fontSize="10">
          N
        </text>
        <text x="0" y="12" textAnchor="middle" fill="#166534" fontSize="10">
          S
        </text>
        <text x="-7" y="4" textAnchor="middle" fill="#166534" fontSize="10">
          W
        </text>
        <text x="7" y="4" textAnchor="middle" fill="#166534" fontSize="10">
          E
        </text>
      </g>

      {/* Legend */}
      <g transform="translate(80, 350)">
        <rect x="0" y="0" width="120" height="40" fill="white" fillOpacity="0.7" rx="5" ry="5" />
        <circle cx="10" cy="10" r="5" fill="#ef4444" />
        <text x="20" y="14" fill="#166534" fontSize="10">
          Village
        </text>
        <path d="M5,25 L15,25" stroke="#16a34a" strokeWidth="2" strokeDasharray="5,5" />
        <text x="20" y="29" fill="#166534" fontSize="10">
          District Boundary
        </text>
      </g>
    </svg>
  )
}
