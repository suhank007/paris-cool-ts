import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Zap, Package, Star } from 'lucide-react'
import FranceMap from './FranceMap'

// Spinning decorative fan for the hero
function HeroCenterFan() {
  return (
    <motion.div
      className="relative flex items-center justify-center"
      animate={{ rotate: 360 }}
      transition={{ duration: 12, ease: 'linear', repeat: Infinity }}
      style={{ filter: 'drop-shadow(0 0 32px rgba(56,189,248,0.5))' }}
    >
      <svg width="220" height="220" viewBox="0 0 260 260">
        <defs>
          <linearGradient id="hero-fan-b1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(186,230,253,0.9)" />
            <stop offset="100%" stopColor="rgba(14,165,233,0.7)" />
          </linearGradient>
          <linearGradient id="hero-fan-b2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(56,189,248,0.8)" />
            <stop offset="100%" stopColor="rgba(3,105,161,0.65)" />
          </linearGradient>
          <radialGradient id="hero-hub" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </radialGradient>
        </defs>
        {[0, 72, 144, 216, 288].map((angle, i) => (
          <g key={i} transform={`rotate(${angle}, 130, 130)`}>
            <path
              d="M 130 130 C 116 114, 106 86, 110 50 C 113 28, 147 28, 150 50 C 154 86, 144 114, 130 130 Z"
              fill={i % 2 === 0 ? 'url(#hero-fan-b1)' : 'url(#hero-fan-b2)'}
            />
          </g>
        ))}
        <circle cx="130" cy="130" r="26" fill="url(#hero-hub)" />
        <circle cx="130" cy="130" r="15" fill="white" opacity="0.92" />
        <circle cx="130" cy="130" r="6" fill="#0369A1" />
      </svg>
    </motion.div>
  )
}

function UrgencyBadge() {
  return (
    <motion.div
      className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full"
      style={{
        background: 'rgba(249,115,22,0.1)',
        border: '1px solid rgba(249,115,22,0.3)',
      }}
      animate={{ opacity: [0.8, 1, 0.8] }}
      transition={{ duration: 2.5, repeat: Infinity }}
    >
      <motion.span
        className="w-2 h-2 rounded-full"
        style={{ background: '#F97316', display: 'inline-block' }}
        animate={{ scale: [1, 1.5, 1], opacity: [1, 0.3, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
      <span className="text-xs font-semibold tracking-wider uppercase" style={{ color: '#FB923C', fontFamily: 'Inter, sans-serif' }}>
        Heatwave Alert — France 2025
      </span>
    </motion.div>
  )
}

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.13 } } }
const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
}

interface HeroSectionProps {
  onBuyNow: () => void
}

export default function HeroSection({ onBuyNow }: HeroSectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const mapY = useTransform(scrollYProgress, [0, 1], [0, -50])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 35])

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse at 15% 25%, rgba(14,165,233,0.12) 0%, transparent 45%),
          radial-gradient(ellipse at 85% 70%, rgba(249,115,22,0.08) 0%, transparent 40%),
          radial-gradient(ellipse at 50% 90%, rgba(99,102,241,0.05) 0%, transparent 35%),
          #030711
        `,
      }}
    >
      {/* Animated ambient light orbs */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 500,
          height: 500,
          left: '5%',
          top: '10%',
          background: 'radial-gradient(circle, rgba(14,165,233,0.08) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
        animate={{ x: [0, 40, 0], y: [0, 25, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 400,
          height: 400,
          right: '5%',
          top: '30%',
          background: 'radial-gradient(circle, rgba(249,115,22,0.07) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* MAIN CONTENT — two columns on desktop */}
      <div className="flex-1 flex items-center w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-16 pt-24 pb-16">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-6 items-center">

          {/* LEFT — text */}
          <motion.div
            className="flex flex-col items-start"
            variants={stagger}
            initial="hidden"
            animate="visible"
            style={{ y: textY }}
          >
            <motion.div variants={fadeUp} className="mb-6">
              <UrgencyBadge />
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-6xl md:text-7xl lg:text-8xl leading-[0.92] font-black mb-2"
              style={{ fontFamily: '"Bebas Neue", sans-serif', letterSpacing: '0.03em' }}
            >
              <span className="text-white">PARIS IS</span>
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #F97316 0%, #EF4444 50%, #FB7185 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                HEATING UP.
              </span>
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #BAE6FD 0%, #38BDF8 50%, #0EA5E9 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                STAY COOL NOW.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-base md:text-lg leading-relaxed mt-5 mb-3 max-w-md"
              style={{ color: 'rgba(226,232,240,0.72)', fontFamily: 'Inter, sans-serif', lineHeight: 1.7 }}
            >
              The temperature is rising across France. When the heatwave rises,
              comfort should be{' '}
              <span style={{ color: '#38BDF8', fontWeight: 600 }}>one click away.</span>
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="text-sm max-w-xs mb-8"
              style={{ color: 'rgba(255,255,255,0.38)', fontFamily: 'Inter, sans-serif', fontStyle: 'italic' }}
            >
              "Beat the Paris heatwave before it beats your day."
            </motion.p>

            {/* Trust row */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mb-8">
              {[
                { Icon: Zap, text: '24-48h delivery' },
                { Icon: Package, text: 'Cash on Delivery' },
                { Icon: Star, text: '4.9/5 · 12,000+ orders' },
              ].map(({ Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 text-sm"
                  style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Inter, sans-serif' }}
                >
                  <Icon size={14} color="#38BDF8" />
                  {text}
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3">
              <motion.a
                href="#products"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold cursor-pointer"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: 'white',
                  fontFamily: 'Inter, sans-serif',
                  textDecoration: 'none',
                  backdropFilter: 'blur(8px)',
                }}
                whileHover={{ background: 'rgba(255,255,255,0.1)', scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M17 8C8 10 5.9 16.17 3.82 21 3 19.28 2 17.12 2 14c0-6.63 5.37-12 12-12" />
                  <path d="M14 8v10M2 14l8-8 4 4" />
                </svg>
                See All Fans
              </motion.a>

              <motion.button
                onClick={onBuyNow}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-bold cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, #F97316, #EF4444)',
                  color: 'white',
                  border: 'none',
                  fontFamily: 'Inter, sans-serif',
                  boxShadow: '0 8px 32px rgba(249,115,22,0.35)',
                }}
                whileHover={{ scale: 1.03, boxShadow: '0 12px 40px rgba(249,115,22,0.5)' }}
                whileTap={{ scale: 0.97 }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                Buy Now
              </motion.button>
            </motion.div>

            {/* Conversion sub-text */}
            <motion.p
              variants={fadeUp}
              className="mt-5 text-xs"
              style={{ color: 'rgba(255,255,255,0.28)', fontFamily: 'Inter, sans-serif' }}
            >
              Cash on Delivery available · Fast ordering · Simple delivery
            </motion.p>
          </motion.div>

          {/* RIGHT — France map + decorative fan */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, x: 50, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: mapY }}
          >
            {/* Map glass card */}
            <div
              className="relative w-full max-w-sm lg:max-w-md"
              style={{
                background: 'rgba(255,255,255,0.025)',
                backdropFilter: 'blur(24px)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '24px',
                padding: '20px',
                boxShadow: '0 0 0 1px rgba(14,165,233,0.05), 0 32px 64px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)',
              }}
            >
              {/* Card header */}
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'Inter, sans-serif' }}>
                    Temperature Map
                  </p>
                  <p className="text-base font-bold text-white mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>
                    France — Live Heatwave
                  </p>
                </div>
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.25)' }}
                >
                  <motion.div
                    className="w-3 h-3 rounded-full"
                    style={{ background: '#EF4444' }}
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                  />
                </div>
              </div>

              {/* France map SVG */}
              <FranceMap className="w-full" style={{ height: '280px' } as React.CSSProperties} />
            </div>

            {/* Decorative floating fan above the card */}
            <motion.div
              className="absolute -top-14 -right-8 opacity-70"
              style={{ animation: 'floatY 5s ease-in-out infinite' }}
            >
              <HeroCenterFan />
            </motion.div>

            {/* Stats floating badges */}
            <motion.div
              className="absolute -bottom-4 -left-4 px-4 py-2.5 rounded-2xl text-sm"
              style={{
                background: 'rgba(14,165,233,0.12)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(14,165,233,0.2)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
              }}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <p className="font-bold text-white text-base" style={{ fontFamily: 'Inter, sans-serif' }}>42°C</p>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif' }}>Paris forecast</p>
            </motion.div>

            <motion.div
              className="absolute top-4 -right-4 px-3 py-2 rounded-xl text-xs"
              style={{
                background: 'rgba(249,115,22,0.12)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(249,115,22,0.2)',
              }}
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <p className="font-bold" style={{ color: '#FB923C', fontFamily: 'Inter, sans-serif' }}>+38°C</p>
              <p style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'Inter, sans-serif' }}>South France</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <span className="text-xs tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.22)', fontFamily: 'Inter, sans-serif' }}>
          Scroll
        </span>
        <motion.div
          className="w-[1px] bg-gradient-to-b from-transparent via-sky-500 to-transparent"
          style={{ height: 40 }}
          animate={{ scaleY: [0, 1, 0], y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </section>
  )
}
