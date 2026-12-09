import React from 'react'

/**
 * Realistic borosilicate laboratory glassware & Bunsen burner SVG components
 * with dynamic liquid fill, meniscus highlight, effervescence bubbles,
 * precipitate settling, steam vapor, and Bunsen burner flames.
 */

function BubblesLayer({ active, color = '#ffffff', cxMin = 72, cxMax = 128, baseY = 172 }) {
  if (!active) return null
  const mid = (cxMin + cxMax) / 2
  const span = (cxMax - cxMin) / 2
  return (
    <g>
      <circle cx={mid - span * 0.55} cy={baseY} r="3.2" fill={color} fillOpacity="0.85" className="animate-bubble-1" />
      <circle cx={mid + span * 0.1} cy={baseY + 4} r="4.2" fill={color} fillOpacity="0.75" className="animate-bubble-2" />
      <circle cx={mid + span * 0.52} cy={baseY - 2} r="2.8" fill={color} fillOpacity="0.85" className="animate-bubble-3" />
      <circle cx={mid - span * 0.18} cy={baseY + 2} r="3.6" fill={color} fillOpacity="0.8" className="animate-bubble-4" />
      <circle cx={mid + span * 0.3} cy={baseY - 6} r="2.4" fill={color} fillOpacity="0.9" className="animate-bubble-1" />
    </g>
  )
}

function SteamLayer({ active, x = 100, y = 42 }) {
  if (!active) return null
  return (
    <g stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" fill="none">
      <path d={`M ${x - 14} ${y} Q ${x - 20} ${y - 14} ${x - 10} ${y - 26}`} className="animate-steam-1" />
      <path d={`M ${x} ${y - 4} Q ${x + 8} ${y - 18} ${x - 2} ${y - 32}`} className="animate-steam-2" />
      <path d={`M ${x + 14} ${y} Q ${x + 20} ${y - 14} ${x + 12} ${y - 26}`} className="animate-steam-3" />
    </g>
  )
}

export function BunsenBurnerSVG({ flameMode = 'off', className = 'w-32 h-36' }) {
  // flameMode: 'off' | 'safety' (yellow luminous) | 'blue' (roaring heating flame)
  const isOn = flameMode !== 'off'
  const isBlue = flameMode === 'blue'

  return (
    <svg viewBox="0 0 140 160" className={className} aria-label="Bunsen Burner">
      <defs>
        <linearGradient id="metalBarrel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="35%" stopColor="#cbd5e1" />
          <stop offset="70%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id="metalBase" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="50%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>

      {/* Flame */}
      {isOn && (
        <g className="animate-flame">
          {isBlue ? (
            <>
              {/* Outer translucent violet-blue cone */}
              <path
                d="M70 8 C54 34 55 58 70 68 C85 58 86 34 70 8 Z"
                fill="#3b82f6"
                fillOpacity="0.62"
              />
              {/* Inner bright cyan hot cone */}
              <path
                d="M70 28 C61 44 62 58 70 67 C78 58 79 44 70 28 Z"
                fill="#38bdf8"
                fillOpacity="0.92"
              />
              <path
                d="M70 42 C66 52 66 60 70 66 C74 60 74 52 70 42 Z"
                fill="#e0f2fe"
              />
            </>
          ) : (
            <>
              {/* Yellow luminous safety flame */}
              <path
                d="M70 10 C51 36 53 60 70 68 C87 60 89 36 70 10 Z"
                fill="#f59e0b"
                fillOpacity="0.85"
              />
              <path
                d="M70 24 C59 42 60 58 70 66 C80 58 81 42 70 24 Z"
                fill="#fde047"
                fillOpacity="0.95"
              />
              <ellipse cx="70" cy="63" rx="6" ry="4" fill="#3b82f6" fillOpacity="0.7" />
            </>
          )}
        </g>
      )}

      {/* Gas inlet tube */}
      <path d="M84 128 L124 128 C128 128 130 132 130 136" stroke="#475569" strokeWidth="6" strokeLinecap="round" fill="none" />
      <rect x="78" y="123" width="16" height="10" rx="2" fill="#64748b" />

      {/* Chimney / Barrel */}
      <rect x="61" y="66" width="18" height="68" rx="2" fill="url(#metalBarrel)" stroke="#475569" strokeWidth="1" />
      {/* Top nozzle rim */}
      <rect x="59" y="64" width="22" height="4" rx="1.5" fill="#94a3b8" />

      {/* Air-hole collar */}
      <rect x="58" y="112" width="24" height="14" rx="2" fill="#475569" />
      <circle
        cx="70"
        cy="119"
        r="3.8"
        fill={isBlue ? '#0f172a' : '#94a3b8'}
        stroke="#cbd5e1"
        strokeWidth="1"
      />

      {/* Heavy stable base */}
      <path d="M36 146 C36 138 52 134 70 134 C88 134 104 138 104 146 L108 152 L32 152 Z" fill="url(#metalBase)" />
      <rect x="30" y="150" width="80" height="5" rx="2.5" fill="#1e293b" />
    </svg>
  )
}

export function LabVesselSVG({
  equipmentId = 'beaker',
  liquidColor = 'rgba(219, 234, 254, 0.5)',
  fillPercent = 0, // 0 to 100
  bubbles = false,
  bubbleColor = '#ffffff',
  steam = false,
  precipitate = null,
  isSwirling = false,
  flameMode = 'off',
  pouringColor = null,
}) {
  const clampedFill = Math.max(0, Math.min(88, fillPercent))
  const showHeat = flameMode !== 'off'

  return (
    <div className="relative flex max-w-full flex-col items-center justify-end select-none">
      {/* Main Glassware SVG */}
      <svg
        viewBox="0 0 200 220"
        className={`h-44 w-40 drop-shadow-sm transition-transform duration-300 sm:h-56 sm:w-52 ${
          isSwirling ? 'animate-swirl' : ''
        }`}
        role="img"
        aria-label={`Virtual ${equipmentId}`}
      >
        <defs>
          {/* Glass sheen gradient */}
          <linearGradient id="glassSheen" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
            <stop offset="18%" stopColor="#ffffff" stopOpacity="0.18" />
            <stop offset="82%" stopColor="#cbd5e1" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.45" />
          </linearGradient>

          {/* Clip paths per vessel */}
          <clipPath id="clip-beaker">
            <path d="M52 54 L52 184 Q52 196 64 196 L136 196 Q148 196 148 184 L148 54 Z" />
          </clipPath>
          <clipPath id="clip-conical">
            <path d="M84 44 L84 82 L44 176 Q40 194 58 196 L142 196 Q160 194 156 176 L116 82 L116 44 Z" />
          </clipPath>
          <clipPath id="clip-test-tube">
            <path d="M80 38 L80 168 A20 20 0 0 0 120 168 L120 38 Z" />
          </clipPath>
          <clipPath id="clip-cylinder">
            <path d="M77 32 L77 188 L123 188 L123 32 Z" />
          </clipPath>
        </defs>

        {/* Steam above vessel */}
        <SteamLayer active={steam} x={100} y={equipmentId === 'beaker' ? 44 : 32} />

        {/* Pouring droplet animation */}
        {pouringColor && (
          <g>
            <circle cx="100" cy="18" r="4.5" fill={pouringColor} className="animate-drop" />
            <circle cx="100" cy="30" r="3.5" fill={pouringColor} className="animate-drop" style={{ animationDelay: '0.25s' }} />
          </g>
        )}

        {/* ================= BEAKER ================= */}
        {equipmentId === 'beaker' && (
          <g>
            {/* Vessel back glass */}
            <path
              d="M46 50 L52 54 L52 184 Q52 196 64 196 L136 196 Q148 196 148 184 L148 54 L152 50"
              fill="#f8fafc"
              fillOpacity="0.65"
            />
            {/* Liquid inside beaker */}
            <g clipPath="url(#clip-beaker)">
              {clampedFill > 0 && (
                <>
                  <rect
                    x="48"
                    y={196 - (clampedFill / 100) * 136}
                    width="104"
                    height={(clampedFill / 100) * 136 + 6}
                    fill={liquidColor}
                    className="transition-all duration-700 ease-out"
                  />
                  {/* Meniscus highlight */}
                  <ellipse
                    cx="100"
                    cy={196 - (clampedFill / 100) * 136}
                    rx="48"
                    ry="5"
                    fill="#ffffff"
                    fillOpacity="0.45"
                    className="transition-all duration-700 ease-out"
                  />
                </>
              )}
              {/* Precipitate settling */}
              {precipitate && (
                <g className="transition-all duration-700">
                  <ellipse cx="100" cy="193" rx="44" ry="8" fill={precipitate.color} fillOpacity="0.92" />
                  <circle cx="76" cy="185" r="3" fill={precipitate.color} fillOpacity="0.7" />
                  <circle cx="94" cy="182" r="2.5" fill={precipitate.color} fillOpacity="0.7" />
                  <circle cx="116" cy="186" r="3.2" fill={precipitate.color} fillOpacity="0.7" />
                  <circle cx="128" cy="184" r="2.2" fill={precipitate.color} fillOpacity="0.65" />
                </g>
              )}
              <BubblesLayer active={bubbles} color={bubbleColor} cxMin={64} cxMax={136} baseY={182} />
            </g>

            {/* Glass sheen & outline */}
            <path
              d="M46 50 L52 56 L52 184 Q52 196 64 196 L136 196 Q148 196 148 184 L148 54 L152 50"
              fill="url(#glassSheen)"
              stroke="#64748b"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Top rim ellipse */}
            <ellipse cx="100" cy="52" rx="50" ry="5.5" fill="none" stroke="#94a3b8" strokeWidth="1.8" />
            {/* Graduation ticks */}
            {[168, 140, 112, 84].map((y, idx) => (
              <g key={y} stroke="#475569" strokeOpacity="0.65">
                <line x1="126" y1={y} x2="142" y2={y} strokeWidth="1.4" />
                <text x="110" y={y + 3} fontSize="8.5" fill="#475569" fontFamily="monospace" stroke="none">
                  {(idx + 1) * 50}
                </text>
              </g>
            ))}
            <text x="60" y="76" fontSize="8" fill="#64748b" fontWeight="600">
              250 mL
            </text>
            {/* Left glass specular reflection */}
            <path d="M60 66 L60 176" stroke="#ffffff" strokeWidth="4" strokeOpacity="0.75" strokeLinecap="round" />
          </g>
        )}

        {/* ================= CONICAL FLASK ================= */}
        {equipmentId === 'conical-flask' && (
          <g>
            <path
              d="M80 40 L84 46 L84 82 L44 176 Q40 194 58 196 L142 196 Q160 194 156 176 L116 82 L116 46 L120 40"
              fill="#f8fafc"
              fillOpacity="0.65"
            />
            <g clipPath="url(#clip-conical)">
              {clampedFill > 0 && (
                <>
                  <rect
                    x="36"
                    y={196 - (clampedFill / 100) * 116}
                    width="128"
                    height={(clampedFill / 100) * 116 + 6}
                    fill={liquidColor}
                    className="transition-all duration-700 ease-out"
                  />
                  <ellipse
                    cx="100"
                    cy={196 - (clampedFill / 100) * 116}
                    rx="52"
                    ry="4.5"
                    fill="#ffffff"
                    fillOpacity="0.45"
                    className="transition-all duration-700 ease-out"
                  />
                </>
              )}
              {precipitate && (
                <g>
                  <ellipse cx="100" cy="193" rx="48" ry="8" fill={precipitate.color} fillOpacity="0.92" />
                  <circle cx="72" cy="186" r="3" fill={precipitate.color} fillOpacity="0.7" />
                  <circle cx="104" cy="184" r="2.8" fill={precipitate.color} fillOpacity="0.7" />
                  <circle cx="126" cy="187" r="2.5" fill={precipitate.color} fillOpacity="0.7" />
                </g>
              )}
              <BubblesLayer active={bubbles} color={bubbleColor} cxMin={68} cxMax={132} baseY={184} />
            </g>

            <path
              d="M80 40 L84 46 L84 82 L44 176 Q40 194 58 196 L142 196 Q160 194 156 176 L116 82 L116 46 L120 40"
              fill="url(#glassSheen)"
              stroke="#64748b"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <ellipse cx="100" cy="40" rx="20" ry="4" fill="none" stroke="#94a3b8" strokeWidth="2" />
            {[170, 146, 122].map((y, idx) => (
              <g key={y}>
                <line x1="122" y1={y} x2="134" y2={y} stroke="#475569" strokeWidth="1.4" strokeOpacity="0.65" />
                <text x="103" y={y + 3} fontSize="8" fill="#475569" fontFamily="monospace">
                  {(idx + 1) * 50}
                </text>
              </g>
            ))}
            <path d="M88 52 L88 82 L56 168" stroke="#ffffff" strokeWidth="3.5" strokeOpacity="0.75" strokeLinecap="round" fill="none" />
          </g>
        )}

        {/* ================= TEST TUBE ================= */}
        {equipmentId === 'test-tube' && (
          <g>
            {/* Subtle metal rack clamp */}
            <rect x="64" y="64" width="72" height="8" rx="3" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.2" />
            <path
              d="M76 34 L80 38 L80 168 A20 20 0 0 0 120 168 L120 38 L124 34"
              fill="#f8fafc"
              fillOpacity="0.7"
            />
            <g clipPath="url(#clip-test-tube)">
              {clampedFill > 0 && (
                <>
                  <rect
                    x="76"
                    y={188 - (clampedFill / 100) * 140}
                    width="48"
                    height={(clampedFill / 100) * 140 + 8}
                    fill={liquidColor}
                    className="transition-all duration-700 ease-out"
                  />
                  <ellipse
                    cx="100"
                    cy={188 - (clampedFill / 100) * 140}
                    rx="19"
                    ry="3.5"
                    fill="#ffffff"
                    fillOpacity="0.5"
                    className="transition-all duration-700 ease-out"
                  />
                </>
              )}
              {precipitate && (
                <ellipse cx="100" cy="182" rx="16" ry="7" fill={precipitate.color} fillOpacity="0.92" />
              )}
              <BubblesLayer active={bubbles} color={bubbleColor} cxMin={86} cxMax={114} baseY={174} />
            </g>
            <path
              d="M76 34 L80 38 L80 168 A20 20 0 0 0 120 168 L120 38 L124 34"
              fill="url(#glassSheen)"
              stroke="#64748b"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <ellipse cx="100" cy="34" rx="24" ry="4" fill="none" stroke="#94a3b8" strokeWidth="2" />
            <path d="M86 48 L86 160" stroke="#ffffff" strokeWidth="3.5" strokeOpacity="0.8" strokeLinecap="round" />
          </g>
        )}

        {/* ================= MEASURING CYLINDER ================= */}
        {equipmentId === 'measuring-cylinder' && (
          <g>
            {/* Hexagonal stable base */}
            <path d="M58 194 L68 186 L132 186 L142 194 L142 199 L58 199 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
            <path d="M72 28 L77 33 L77 186 L123 186 L123 33 L127 28" fill="#f8fafc" fillOpacity="0.7" />
            <g clipPath="url(#clip-cylinder)">
              {clampedFill > 0 && (
                <>
                  <rect
                    x="74"
                    y={186 - (clampedFill / 100) * 144}
                    width="52"
                    height={(clampedFill / 100) * 144 + 4}
                    fill={liquidColor}
                    className="transition-all duration-700 ease-out"
                  />
                  {/* Concave meniscus curve */}
                  <path
                    d={`M77 ${186 - (clampedFill / 100) * 144} Q100 ${192 - (clampedFill / 100) * 144} 123 ${186 - (clampedFill / 100) * 144}`}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2.4"
                    strokeOpacity="0.8"
                  />
                </>
              )}
              {precipitate && (
                <rect x="77" y="179" width="46" height="8" fill={precipitate.color} fillOpacity="0.92" />
              )}
              <BubblesLayer active={bubbles} color={bubbleColor} cxMin={84} cxMax={116} baseY={176} />
            </g>
            <path
              d="M72 28 L77 33 L77 186 L123 186 L123 33 L127 28"
              fill="url(#glassSheen)"
              stroke="#64748b"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <ellipse cx="100" cy="30" rx="25" ry="4" fill="none" stroke="#94a3b8" strokeWidth="1.8" />
            {[164, 136, 108, 80, 52].map((y, idx) => (
              <g key={y}>
                <line x1="106" y1={y} x2="120" y2={y} stroke="#334155" strokeWidth="1.3" strokeOpacity="0.75" />
                <line x1="112" y1={y + 14} x2="120" y2={y + 14} stroke="#64748b" strokeWidth="1" strokeOpacity="0.6" />
                <text x="86" y={y + 3} fontSize="8" fill="#334155" fontFamily="monospace">
                  {(idx + 1) * 20}
                </text>
              </g>
            ))}
            <path d="M83 42 L83 176" stroke="#ffffff" strokeWidth="3.2" strokeOpacity="0.8" strokeLinecap="round" />
          </g>
        )}
      </svg>

      {/* Tripod & Wire Gauze + Bunsen Burner underneath when heating is active */}
      <div className="relative -mt-3 flex flex-col items-center sm:-mt-4">
        {/* Wire gauze & tripod top */}
        <div
          className={`h-2 w-32 rounded-full border transition-colors duration-500 sm:w-40 ${
            showHeat
              ? 'border-orange-400 bg-gradient-to-r from-slate-600 via-orange-400 to-slate-600 shadow-[0_0_16px_rgba(251,146,60,0.65)]'
              : 'border-slate-300 bg-slate-200'
          }`}
        />
        <div className="relative flex w-36 justify-between px-3 sm:w-44 sm:px-4">
          <div className="h-20 w-1.5 -rotate-6 rounded-full bg-slate-500 sm:h-24" />
          <div className="-mt-2.5 sm:-mt-3">
            <BunsenBurnerSVG flameMode={flameMode} className="h-24 w-20 sm:h-28 sm:w-24" />
          </div>
          <div className="h-20 w-1.5 rotate-6 rounded-full bg-slate-500 sm:h-24" />
        </div>
        {/* Heatproof lab mat */}
        <div className="-mt-1 h-2.5 w-44 max-w-full rounded-md bg-slate-300 shadow-inner sm:w-52" />
      </div>
    </div>
  )
}

export function EquipmentIcon({ id, className = 'w-11 h-11' }) {
  if (id === 'beaker') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <path d="M14 14 L17 17 L17 50 Q17 55 22 55 L42 55 Q47 55 47 50 L47 17 L49 14" fill="#eff6ff" stroke="#2563eb" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M18 34 L46 34 L46 50 Q46 54 42 54 L22 54 Q18 54 18 50 Z" fill="#60a5fa" fillOpacity="0.45" />
        <line x1="36" y1="26" x2="43" y2="26" stroke="#2563eb" strokeWidth="1.6" />
        <line x1="36" y1="36" x2="43" y2="36" stroke="#2563eb" strokeWidth="1.6" />
        <line x1="36" y1="46" x2="43" y2="46" stroke="#2563eb" strokeWidth="1.6" />
      </svg>
    )
  }
  if (id === 'conical-flask') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <path d="M25 12 L27 15 L27 25 L14 49 Q12 55 18 55 L46 55 Q52 55 50 49 L37 25 L37 15 L39 12" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 40 L44 40 L49 49 Q51 54 46 54 L18 54 Q13 54 15 49 Z" fill="#a78bfa" fillOpacity="0.5" />
        <line x1="24" y1="12" x2="40" y2="12" stroke="#7c3aed" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    )
  }
  if (id === 'test-tube') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <path d="M23 11 L25 14 L25 46 A7 7 0 0 0 39 46 L39 14 L41 11" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M26 32 L38 32 L38 46 A6 6 0 0 1 26 46 Z" fill="#818cf8" fillOpacity="0.55" />
        <line x1="21" y1="11" x2="43" y2="11" stroke="#4f46e5" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    )
  }
  if (id === 'measuring-cylinder') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <path d="M22 10 L24 13 L24 52 L40 52 L40 13 L42 10" fill="#ecfeff" stroke="#0284c7" strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="25" y="28" width="14" height="23" fill="#38bdf8" fillOpacity="0.45" />
        <rect x="17" y="52" width="30" height="4" rx="2" fill="#0284c7" />
        <line x1="32" y1="22" x2="38" y2="22" stroke="#0284c7" strokeWidth="1.5" />
        <line x1="32" y1="32" x2="38" y2="32" stroke="#0284c7" strokeWidth="1.5" />
        <line x1="32" y1="42" x2="38" y2="42" stroke="#0284c7" strokeWidth="1.5" />
      </svg>
    )
  }
  // Bunsen burner icon
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M32 7 C24 18 25 28 32 32 C39 28 40 18 32 7 Z" fill="#3b82f6" fillOpacity="0.8" />
      <path d="M32 16 C28 23 28 28 32 31 C36 28 36 23 32 16 Z" fill="#38bdf8" />
      <rect x="28" y="31" width="8" height="20" rx="1.5" fill="#64748b" />
      <path d="M18 55 C18 51 24 49 32 49 C40 49 46 51 46 55 Z" fill="#334155" />
    </svg>
  )
}
