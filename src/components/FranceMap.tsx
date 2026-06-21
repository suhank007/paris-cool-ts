import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// France outline — 500×420 viewBox, clockwise from Calais
const FRANCE_PATH = `
  M 228,22 L 262,15 L 298,30 L 342,62 L 385,108
  L 392,148 L 378,192 L 358,232 L 365,272
  L 342,298 L 312,314 L 278,320 L 240,316
  L 204,308 L 172,300 L 140,305 L 112,322
  L 85,350 L 62,382 L 55,412 L 65,440
  L 80,455 L 62,462 L 40,468 L 24,458
  L 24,442 L 42,435 L 65,430 L 88,422
  L 112,410 L 128,392 L 128,372 L 138,355
  L 152,338 L 162,320 L 175,305 L 188,288
  L 196,268 L 200,248 L 202,228 L 204,208
  L 205,188 L 206,168 L 207,148 L 208,128
  L 210,108 L 214,88 L 218,68 L 222,50
  L 225,35 L 228,22 Z
`

// City markers with geographic positions in our viewBox
const CITIES = [
  { id: 'paris', label: 'Paris', x: 262, y: 145, capital: true },
  { id: 'lyon', label: 'Lyon', x: 346, y: 248 },
  { id: 'marseille', label: 'Marseille', x: 314, y: 308 },
  { id: 'nice', label: 'Nice', x: 365, y: 278 },
  { id: 'bordeaux', label: 'Bordeaux', x: 108, y: 368 },
  { id: 'toulouse', label: 'Toulouse', x: 212, y: 316 },
  { id: 'strasbourg', label: 'Strasbourg', x: 388, y: 115 },
  { id: 'lille', label: 'Lille', x: 252, y: 52 },
]

// Heat intensity per city (0-1)
const HEAT: Record<string, number> = {
  paris: 1.0,
  lyon: 0.82,
  marseille: 0.88,
  nice: 0.75,
  bordeaux: 0.65,
  toulouse: 0.78,
  strasbourg: 0.55,
  lille: 0.45,
}

const HEAT_COLORS = ['#F59E0B', '#F97316', '#EF4444', '#DC2626']

function heatColor(intensity: number): string {
  const idx = Math.min(3, Math.floor(intensity * 4))
  return HEAT_COLORS[idx]
}

// Airflow line start/end positions (radiating from Paris)
const AIRFLOW_LINES = [
  { x1: 262, y1: 145, x2: 80, y2: 60 },
  { x1: 262, y1: 145, x2: 420, y2: 80 },
  { x1: 262, y1: 145, x2: 20, y2: 260 },
  { x1: 262, y1: 145, x2: 420, y2: 300 },
  { x1: 262, y1: 145, x2: 200, y2: 430 },
  { x1: 262, y1: 145, x2: 350, y2: 400 },
  { x1: 262, y1: 145, x2: 262, y2: 10 },
  { x1: 262, y1: 145, x2: 100, y2: 420 },
]

interface FranceMapProps {
  className?: string
  style?: React.CSSProperties
}

export default function FranceMap({ className = '', style }: FranceMapProps) {
  const [isCooling, setIsCooling] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setIsCooling(true), 3500)
    return () => clearTimeout(t)
  }, [])

  const mapFill = isCooling
    ? 'rgba(3,105,161,0.18)'
    : 'rgba(120,53,15,0.22)'

  const mapStroke = isCooling
    ? 'rgba(56,189,248,0.5)'
    : 'rgba(249,115,22,0.45)'

  return (
    <div className={`relative ${className}`} style={{ userSelect: 'none', ...style }}>
      {/* Outer ambient glow behind the map */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        animate={{
          background: isCooling
            ? 'radial-gradient(ellipse at 52% 34%, rgba(14,165,233,0.14) 0%, transparent 65%)'
            : 'radial-gradient(ellipse at 52% 34%, rgba(249,115,22,0.14) 0%, transparent 65%)',
        }}
        transition={{ duration: 2 }}
      />

      <svg
        viewBox="0 0 500 490"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid meet"
        style={{ overflow: 'visible' }}
      >
        <defs>
          {/* Heat radial gradient centered on Paris */}
          <radialGradient id="heat-grad" cx="52%" cy="30%" r="55%">
            <stop offset="0%" stopColor="#EF4444" stopOpacity="0.55" />
            <stop offset="35%" stopColor="#F97316" stopOpacity="0.4" />
            <stop offset="70%" stopColor="#F59E0B" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#78350F" stopOpacity="0.08" />
          </radialGradient>

          {/* Cool radial gradient */}
          <radialGradient id="cool-grad" cx="52%" cy="30%" r="60%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
            <stop offset="40%" stopColor="#0EA5E9" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0369A1" stopOpacity="0.06" />
          </radialGradient>

          <filter id="map-glow">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" />
          </filter>

          <filter id="city-glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" />
          </filter>
        </defs>

        {/* Base France shape */}
        <motion.path
          d={FRANCE_PATH}
          animate={{
            fill: mapFill,
            stroke: mapStroke,
          }}
          transition={{ duration: 1.8, ease: 'easeInOut' }}
          strokeWidth="1.5"
          filter="url(#map-glow)"
        />

        {/* Heat overlay gradient */}
        <AnimatePresence>
          {!isCooling && (
            <motion.path
              key="heat"
              d={FRANCE_PATH}
              fill="url(#heat-grad)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
            />
          )}
        </AnimatePresence>

        {/* Cool overlay gradient */}
        <AnimatePresence>
          {isCooling && (
            <motion.path
              key="cool"
              d={FRANCE_PATH}
              fill="url(#cool-grad)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
            />
          )}
        </AnimatePresence>

        {/* Heatwave pulsing rings from Paris */}
        <AnimatePresence>
          {!isCooling &&
            [28, 54, 82, 112].map((r, i) => (
              <motion.circle
                key={`heat-ring-${i}`}
                cx={262}
                cy={145}
                r={r}
                fill="none"
                stroke={`rgba(239,68,68,${0.55 - i * 0.1})`}
                strokeWidth={2 - i * 0.3}
                animate={{ opacity: [0, 0.9, 0], scale: [0.8, 1.1, 0.8] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  delay: i * 0.52,
                  ease: 'easeOut',
                }}
                style={{ transformOrigin: '262px 145px' }}
                initial={{ opacity: 0 }}
                exit={{ opacity: 0 }}
              />
            ))}
        </AnimatePresence>

        {/* Airflow breeze lines (cooling phase) */}
        <AnimatePresence>
          {isCooling &&
            AIRFLOW_LINES.map((line, i) => (
              <motion.line
                key={`flow-${i}`}
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
                stroke="rgba(56,189,248,0.35)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="8 14"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, delay: i * 0.12, ease: 'easeOut' }}
              />
            ))}
        </AnimatePresence>

        {/* City markers */}
        {CITIES.map((city) => {
          const heat = HEAT[city.id] ?? 0.5
          const dotColor = isCooling ? '#38BDF8' : heatColor(heat)
          const dotR = city.capital ? 7 : 5

          return (
            <g key={city.id}>
              {/* Outer pulse ring */}
              <motion.circle
                cx={city.x}
                cy={city.y}
                r={dotR + 8}
                fill="none"
                stroke={dotColor}
                strokeWidth="1"
                animate={{ opacity: [0.5, 0, 0.5], r: [dotR + 4, dotR + 14, dotR + 4] }}
                transition={{ duration: 2 + (1 - heat), repeat: Infinity, ease: 'easeOut' }}
                opacity="0.5"
              />
              {/* Dot */}
              <motion.circle
                cx={city.x}
                cy={city.y}
                r={dotR}
                animate={{ fill: dotColor }}
                transition={{ duration: 1.5 }}
                stroke="rgba(255,255,255,0.5)"
                strokeWidth={city.capital ? 2 : 1.5}
                filter="url(#city-glow)"
              />
              {/* Label */}
              <text
                x={city.x + (city.capital ? 10 : 8)}
                y={city.y + 4}
                fill="rgba(255,255,255,0.82)"
                fontSize={city.capital ? 12 : 9.5}
                fontWeight={city.capital ? '700' : '500'}
                fontFamily="Inter, sans-serif"
              >
                {city.label}
              </text>
            </g>
          )
        })}

        {/* Paris temperature badge */}
        <motion.g animate={{ opacity: [0.85, 1, 0.85] }} transition={{ duration: 2.5, repeat: Infinity }}>
          <rect
            x={262 - 30}
            y={145 + 14}
            width={60}
            height={24}
            rx={12}
            fill={isCooling ? 'rgba(14,165,233,0.8)' : 'rgba(239,68,68,0.85)'}
          />
          <motion.text
            x={262}
            y={145 + 30}
            fill="white"
            fontSize="12"
            fontWeight="800"
            fontFamily="Inter, sans-serif"
            textAnchor="middle"
            animate={{ opacity: 1 }}
          >
            {isCooling ? '20°C ↓' : '42°C ↑'}
          </motion.text>
        </motion.g>

        {/* Heatwave alert label */}
        <AnimatePresence>
          {!isCooling && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
            >
              <rect x={178} y={82} width={100} height={22} rx={11} fill="rgba(239,68,68,0.15)" stroke="rgba(239,68,68,0.4)" strokeWidth="1" />
              <text x={228} y={97} fill="#FCA5A5" fontSize="10" fontWeight="700" fontFamily="Inter, sans-serif" textAnchor="middle" letterSpacing="0.05em">
                HEATWAVE ALERT
              </text>
            </motion.g>
          )}
        </AnimatePresence>

        {/* Cool breeze label */}
        <AnimatePresence>
          {isCooling && (
            <motion.g
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
            >
              <rect x={178} y={82} width={100} height={22} rx={11} fill="rgba(14,165,233,0.15)" stroke="rgba(14,165,233,0.4)" strokeWidth="1" />
              <text x={228} y={97} fill="#7DD3FC" fontSize="10" fontWeight="700" fontFamily="Inter, sans-serif" textAnchor="middle" letterSpacing="0.05em">
                COOL BREEZE ACTIVE
              </text>
            </motion.g>
          )}
        </AnimatePresence>

        {/* Corsica */}
        <motion.ellipse
          cx={430}
          cy={368}
          rx={10}
          ry={15}
          animate={{ fill: mapFill, stroke: mapStroke }}
          transition={{ duration: 1.8 }}
          strokeWidth="1"
        />
      </svg>

      {/* Legend */}
      <div className="absolute bottom-2 left-3 flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: isCooling ? '#38BDF8' : '#EF4444' }} />
          <span className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif' }}>
            {isCooling ? 'Cooled zones' : 'Heat zones'}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full border-2" style={{ borderColor: 'rgba(255,255,255,0.4)', background: 'transparent' }} />
          <span className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif' }}>
            City
          </span>
        </div>
      </div>
    </div>
  )
}
