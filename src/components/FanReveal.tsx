import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Each blade is a large sector shape (120° of a circle, radius 2200px)
// Together 3 blades cover a full 360° — meaning the whole viewport at any size
const R = 2200
const BLADE_PATH = `M 0,0 L ${R},0 A ${R},${R} 0 0,1 ${-R / 2},${Math.round(R * 0.866)} Z`

interface Particle {
  x: number
  y: number
  size: number
  delay: number
  duration: number
  color: string
}

function BackgroundParticles() {
  const particles: Particle[] = Array.from({ length: 22 }, (_, i) => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2.5 + 0.5,
    delay: Math.random() * 3,
    duration: 3 + Math.random() * 4,
    color: i % 3 === 0 ? '#F97316' : i % 3 === 1 ? '#0EA5E9' : '#38BDF8',
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            opacity: 0.5,
          }}
          animate={{ opacity: [0.15, 0.7, 0.15], scale: [0.8, 1.5, 0.8] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay }}
        />
      ))}
    </div>
  )
}

export default function FanReveal({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<'intro' | 'spinning' | 'shrink' | 'done'>('intro')
  const fanRef = useRef<SVGSVGElement>(null)

  // Control spin speed via CSS animation
  useEffect(() => {
    const el = fanRef.current
    if (!el) return
    const speeds: Record<string, string> = {
      intro: '2.5s',
      spinning: '0.38s',
      shrink: '6s',
    }
    el.style.animation = `fanSpin ${speeds[phase] ?? '2.5s'} linear infinite`
  }, [phase])

  // Phase timeline
  useEffect(() => {
    const t1 = setTimeout(() => setPhase('spinning'), 800)
    const t2 = setTimeout(() => setPhase('shrink'), 2400)
    const t3 = setTimeout(() => onComplete(), 3300)
    return () => [t1, t2, t3].forEach(clearTimeout)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center"
      style={{ background: '#030711' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      <BackgroundParticles />

      {/* Ambient glow — breathes */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 600,
          height: 600,
          background: 'radial-gradient(circle, rgba(14,165,233,0.18) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 400,
          height: 400,
          background: 'radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)',
          filter: 'blur(60px)',
          top: '60%',
          left: '60%',
          transform: 'translate(-50%,-50%)',
        }}
        animate={{ scale: [1.2, 0.9, 1.2], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      {/* The 3-blade fan covering the screen */}
      <motion.div
        className="absolute flex items-center justify-center"
        style={{ inset: 0 }}
        animate={{
          scale: phase === 'shrink' ? 0 : 1,
          opacity: phase === 'shrink' ? 0 : 1,
        }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      >
        <svg
          ref={fanRef}
          width="100%"
          height="100%"
          viewBox={`${-R} ${-R} ${R * 2} ${R * 2}`}
          style={{ position: 'absolute', overflow: 'visible' }}
        >
          <defs>
            <linearGradient id="blade-a" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0C4A6E" stopOpacity="0.95" />
              <stop offset="60%" stopColor="#0369A1" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id="blade-b" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#071A2E" stopOpacity="0.97" />
              <stop offset="100%" stopColor="#0C4A6E" stopOpacity="0.92" />
            </linearGradient>
            <radialGradient id="hub-grad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="40%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0369A1" />
            </radialGradient>
            <filter id="blade-glow">
              <feGaussianBlur stdDeviation="12" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" />
            </filter>
          </defs>

          {/* 3 blades at 0°, 120°, 240° */}
          {[0, 120, 240].map((angle, i) => (
            <path
              key={i}
              d={BLADE_PATH}
              transform={`rotate(${angle})`}
              fill={i % 2 === 0 ? 'url(#blade-a)' : 'url(#blade-b)'}
            />
          ))}

          {/* Outer ring glow on blade edges */}
          {[0, 120, 240].map((angle, i) => (
            <line
              key={`edge-${i}`}
              x1="0"
              y1="0"
              x2={R * Math.cos((angle * Math.PI) / 180)}
              y2={R * Math.sin((angle * Math.PI) / 180)}
              stroke="rgba(56,189,248,0.3)"
              strokeWidth="4"
              filter="url(#blade-glow)"
            />
          ))}

          {/* Hub */}
          <circle cx="0" cy="0" r="72" fill="url(#hub-grad)" />
          <circle cx="0" cy="0" r="44" fill="white" opacity="0.9" />
          <circle cx="0" cy="0" r="18" fill="#0369A1" />
        </svg>
      </motion.div>

      {/* Brand text — visible through the spinning */}
      <motion.div
        className="relative z-10 text-center select-none pointer-events-none"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{
          opacity: phase === 'shrink' ? 0 : [0, 1],
          scale: phase === 'shrink' ? 0.8 : 1,
        }}
        transition={{ duration: 0.6, delay: phase === 'intro' ? 0.3 : 0 }}
      >
        <h1
          className="text-8xl md:text-9xl tracking-[0.25em] text-white"
          style={{
            fontFamily: '"Bebas Neue", sans-serif',
            textShadow: '0 0 60px rgba(14,165,233,0.8), 0 0 120px rgba(14,165,233,0.4)',
          }}
        >
          COOLWAVE
        </h1>
        <motion.p
          className="mt-3 text-sm font-medium tracking-[0.45em] uppercase"
          style={{ color: '#38BDF8' }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Beat the Heat · Stay Cool
        </motion.p>
      </motion.div>

      {/* Skip */}
      <button
        onClick={onComplete}
        className="absolute top-5 right-5 z-20 text-xs font-medium tracking-widest uppercase cursor-pointer transition-colors duration-200"
        style={{ color: 'rgba(255,255,255,0.3)' }}
        onMouseEnter={(e) => ((e.target as HTMLElement).style.color = 'rgba(255,255,255,0.7)')}
        onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'rgba(255,255,255,0.3)')}
      >
        Skip →
      </button>
    </motion.div>
  )
}
