import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Wind } from 'lucide-react'

interface CTASectionProps {
  onBuyNow: () => void
}

export default function CTASection({ onBuyNow }: CTASectionProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      className="relative py-28 md:py-40 overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse at 50% 50%, rgba(14,165,233,0.10) 0%, transparent 60%),
          radial-gradient(ellipse at 80% 20%, rgba(249,115,22,0.07) 0%, transparent 40%),
          #030711
        `,
      }}
    >
      {/* Animated fan blades background (very subtle) */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, ease: 'linear', repeat: Infinity }}
        style={{ opacity: 0.03 }}
      >
        <svg width="800" height="800" viewBox="0 0 260 260">
          {[0, 72, 144, 216, 288].map((angle, i) => (
            <g key={i} transform={`rotate(${angle}, 130, 130)`}>
              <path
                d="M 130 130 C 116 114, 106 86, 110 50 C 113 28, 147 28, 150 50 C 154 86, 144 114, 130 130 Z"
                fill="white"
              />
            </g>
          ))}
        </svg>
      </motion.div>

      {/* Horizontal divider lines */}
      <div className="absolute inset-x-0 top-0" style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(14,165,233,0.2), transparent)' }} />

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 text-center">
        {/* Heat badge */}
        <motion.div
          className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full mb-8"
          style={{
            background: 'rgba(249,115,22,0.08)',
            border: '1px solid rgba(249,115,22,0.25)',
          }}
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="w-2 h-2 rounded-full inline-block"
            style={{ background: '#F97316' }}
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
          <span
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: '#FB923C', fontFamily: 'Inter, sans-serif' }}
          >
            Heatwave expected this weekend across Île-de-France
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h2
          className="font-black text-white leading-[0.92] mb-6"
          style={{
            fontFamily: '"Bebas Neue", sans-serif',
            fontSize: 'clamp(3rem, 8vw, 6rem)',
            letterSpacing: '0.04em',
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          DON'T WAIT FOR THE{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #F97316, #EF4444)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            HEATWAVE.
          </span>
          <br />
          GET YOUR FAN{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #38BDF8, #0EA5E9)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            TODAY.
          </span>
        </motion.h2>

        <motion.p
          className="text-base md:text-lg mb-12 max-w-xl mx-auto"
          style={{ color: 'rgba(255,255,255,0.48)', fontFamily: 'Inter, sans-serif', lineHeight: 1.7 }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          When the heatwave rises, comfort should be one click away.
          Order now — fast delivery, cash on delivery, no complications.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <motion.button
            onClick={onBuyNow}
            className="inline-flex items-center justify-center gap-2.5 px-10 py-5 rounded-full text-base font-bold text-white cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, #F97316, #EF4444)',
              border: 'none',
              boxShadow: '0 12px 40px rgba(249,115,22,0.4)',
              fontFamily: 'Inter, sans-serif',
            }}
            whileHover={{ scale: 1.04, boxShadow: '0 16px 52px rgba(249,115,22,0.55)' }}
            whileTap={{ scale: 0.97 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            Order Now — Beat the Heat
          </motion.button>

          <motion.a
            href="#products"
            className="inline-flex items-center justify-center gap-2.5 px-10 py-5 rounded-full text-base font-semibold cursor-pointer"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: 'white',
              fontFamily: 'Inter, sans-serif',
              textDecoration: 'none',
              backdropFilter: 'blur(8px)',
            }}
            whileHover={{ background: 'rgba(255,255,255,0.09)', scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <Wind size={16} />
            Browse All Fans
          </motion.a>
        </motion.div>

        {/* Bottom trust strip */}
        <motion.div
          className="mt-12 flex flex-wrap gap-6 justify-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {[
            '⚡ 24-48h delivery across France',
            '✓ Cash on Delivery — no card needed',
            '↩ 30-day free returns',
          ].map((text) => (
            <span
              key={text}
              className="text-sm"
              style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Inter, sans-serif' }}
            >
              {text}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
