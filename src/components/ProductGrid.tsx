import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { products } from '../data/products'
import ProductCard, { cardVariants } from './ProductCard'
import type { Product } from '../types'

interface ProductGridProps {
  onBuyNow: (product: Product) => void
}

export default function ProductGrid({ onBuyNow }: ProductGridProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="products"
      ref={ref}
      className="relative py-24 md:py-32"
      style={{
        background: `
          radial-gradient(ellipse at 50% 0%, rgba(14,165,233,0.06) 0%, transparent 50%),
          #071A2E
        `,
      }}
    >
      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 50" preserveAspectRatio="none" style={{ display: 'block' }}>
          <path d="M0,0 C480,50 960,0 1440,40 L1440,0 Z" fill="#030711" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {/* Urgency ticker */}
          <motion.div
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full mb-6"
            style={{
              background: 'rgba(249,115,22,0.08)',
              border: '1px solid rgba(249,115,22,0.2)',
            }}
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="2.5">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#FB923C', fontFamily: 'Inter, sans-serif' }}>
              Heatwave incoming — order before stock runs out
            </span>
          </motion.div>

          <h2
            className="text-5xl md:text-6xl font-black text-white mb-4"
            style={{ fontFamily: '"Bebas Neue", sans-serif', letterSpacing: '0.04em' }}
          >
            FANS FOR THE SUMMER{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #38BDF8, #0EA5E9)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              FRANCE NEEDS
            </span>
          </h2>
          <p
            className="text-base max-w-xl mx-auto"
            style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'Inter, sans-serif', lineHeight: 1.7 }}
          >
            Cool air, simple ordering, fast delivery. Each model selected for the
            French summer climate — from apartments to open offices.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onBuyNow={onBuyNow} />
          ))}
        </motion.div>

        {/* Bottom stats bar */}
        <motion.div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          {[
            { value: '12,000+', label: 'Happy customers' },
            { value: '4.9/5', label: 'Average rating' },
            { value: '24h', label: 'Express delivery' },
            { value: '€0', label: 'COD surcharge' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center py-5 rounded-2xl"
              style={{
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <p
                className="text-3xl font-black"
                style={{
                  fontFamily: '"Bebas Neue", sans-serif',
                  background: 'linear-gradient(135deg, #38BDF8, #0EA5E9)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  letterSpacing: '0.05em',
                }}
              >
                {stat.value}
              </p>
              <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.38)', fontFamily: 'Inter, sans-serif' }}>
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
