import { motion } from 'framer-motion'
import type { Product } from '../types'

// Fan type SVG illustrations — white/light on dark background
function FanIcon({ type }: { type: Product['type'] }) {
  const icons: Record<Product['type'], JSX.Element> = {
    tower: (
      <svg viewBox="0 0 72 72" width="72" height="72" fill="none">
        <rect x="24" y="6" width="24" height="56" rx="10" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
        {[14, 22, 30, 38, 46].map((y) => (
          <rect key={y} x="29" y={y} width="14" height="2" rx="1" fill="rgba(56,189,248,0.6)" />
        ))}
        <circle cx="36" cy="12" r="3" fill="#38BDF8" />
        <rect x="28" y="58" width="16" height="5" rx="2.5" fill="rgba(255,255,255,0.15)" />
      </svg>
    ),
    desk: (
      <svg viewBox="0 0 72 72" width="72" height="72" fill="none">
        <circle cx="36" cy="34" r="22" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        {[0, 72, 144, 216, 288].map((a, i) => (
          <g key={i} transform={`rotate(${a}, 36, 34)`}>
            <path d="M 36 34 C 30 28, 28 18, 30 11 C 31.5 7, 40.5 7, 42 11 C 44 18, 42 28, 36 34 Z"
              fill="rgba(56,189,248,0.55)" />
          </g>
        ))}
        <circle cx="36" cy="34" r="7" fill="rgba(255,255,255,0.15)" />
        <circle cx="36" cy="34" r="3.5" fill="#0EA5E9" />
        <rect x="33" y="56" width="6" height="10" rx="2" fill="rgba(255,255,255,0.12)" />
      </svg>
    ),
    pedestal: (
      <svg viewBox="0 0 72 72" width="72" height="72" fill="none">
        <circle cx="36" cy="26" r="18" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        {[0, 72, 144, 216, 288].map((a, i) => (
          <g key={i} transform={`rotate(${a}, 36, 26)`}>
            <path d="M 36 26 C 31 21, 29 13, 31 8 C 32 5, 40 5, 41 8 C 43 13, 41 21, 36 26 Z"
              fill="rgba(56,189,248,0.52)" />
          </g>
        ))}
        <circle cx="36" cy="26" r="6" fill="rgba(255,255,255,0.15)" />
        <circle cx="36" cy="26" r="3" fill="#0EA5E9" />
        <rect x="34.5" y="44" width="3" height="18" rx="1.5" fill="rgba(255,255,255,0.15)" />
        <ellipse cx="36" cy="64" rx="14" ry="4" fill="rgba(255,255,255,0.1)" />
      </svg>
    ),
    portable: (
      <svg viewBox="0 0 72 72" width="72" height="72" fill="none">
        <rect x="16" y="18" width="40" height="40" rx="12" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        {[0, 90, 180, 270].map((a, i) => (
          <g key={i} transform={`rotate(${a}, 36, 38)`}>
            <path d="M 36 38 C 32 34, 30 28, 32 23 C 33 20, 39 20, 40 23 C 42 28, 40 34, 36 38 Z"
              fill="rgba(56,189,248,0.55)" />
          </g>
        ))}
        <circle cx="36" cy="38" r="5.5" fill="rgba(255,255,255,0.15)" />
        <circle cx="36" cy="38" r="2.5" fill="#0EA5E9" />
        <rect x="30" y="8" width="12" height="10" rx="5" fill="rgba(255,255,255,0.12)" />
        <rect x="34" y="11" width="4" height="5" rx="2" fill="rgba(56,189,248,0.5)" />
      </svg>
    ),
    bladeless: (
      <svg viewBox="0 0 72 72" width="72" height="72" fill="none">
        <ellipse cx="36" cy="30" rx="20" ry="24" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="9" />
        <ellipse cx="36" cy="30" rx="20" ry="24" fill="none" stroke="rgba(56,189,248,0.25)" strokeWidth="3" />
        {[-5, 0, 5].map((x) => (
          <motion.line key={x} x1={36 + x} y1="7" x2={36 + x} y2="20"
            stroke="rgba(56,189,248,0.6)" strokeWidth="1.5" strokeLinecap="round"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: Math.abs(x) * 0.2 }}
          />
        ))}
        <rect x="29" y="54" width="14" height="5" rx="2.5" fill="rgba(255,255,255,0.12)" />
        <rect x="26" y="58" width="20" height="8" rx="4" fill="rgba(255,255,255,0.1)" />
      </svg>
    ),
    wall: (
      <svg viewBox="0 0 72 72" width="72" height="72" fill="none">
        <rect x="10" y="20" width="52" height="36" rx="8" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        {[0, 60, 120, 180, 240, 300].map((a, i) => (
          <g key={i} transform={`rotate(${a}, 36, 38)`}>
            <path d="M 36 38 C 32 34, 30 28, 32 22 C 33 19, 39 19, 40 22 C 42 28, 40 34, 36 38 Z"
              fill="rgba(56,189,248,0.48)" />
          </g>
        ))}
        <circle cx="36" cy="38" r="6" fill="rgba(255,255,255,0.12)" />
        <circle cx="36" cy="38" r="3" fill="#0EA5E9" />
        <rect x="24" y="24" width="6" height="2" rx="1" fill="rgba(255,255,255,0.3)" />
        <rect x="32" y="24" width="6" height="2" rx="1" fill="rgba(255,255,255,0.3)" />
      </svg>
    ),
  }
  return icons[type]
}

export const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

interface ProductCardProps {
  product: Product
  onBuyNow: (product: Product) => void
}

export default function ProductCard({ product, onBuyNow }: ProductCardProps) {
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -5, boxShadow: '0 24px 60px rgba(14,165,233,0.12), 0 0 0 1px rgba(14,165,233,0.12)' }}
      className="flex flex-col rounded-2xl overflow-hidden cursor-default"
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.07)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.05)',
        transition: 'box-shadow 0.3s ease, transform 0.3s ease',
      }}
    >
      {/* Badge row */}
      <div className="flex items-center justify-between px-4 pt-4">
        {product.badge ? (
          <span
            className="px-2.5 py-1 rounded-full text-xs font-bold text-white"
            style={{ background: product.badgeColor, fontFamily: 'Inter, sans-serif' }}
          >
            {product.badge}
          </span>
        ) : (
          <span />
        )}
        <span
          className="text-xs font-bold px-2 py-1 rounded-full"
          style={{
            background: 'rgba(239,68,68,0.12)',
            color: '#FCA5A5',
            border: '1px solid rgba(239,68,68,0.18)',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          -{discount}%
        </span>
      </div>

      {/* Fan illustration */}
      <div
        className="flex items-center justify-center py-6"
        style={{
          background: 'linear-gradient(135deg, rgba(14,165,233,0.1) 0%, rgba(3,105,161,0.15) 100%)',
          margin: '12px',
          borderRadius: '16px',
          border: '1px solid rgba(14,165,233,0.1)',
        }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, ease: 'linear', repeat: Infinity }}
          style={{ filter: 'drop-shadow(0 0 12px rgba(14,165,233,0.4))' }}
        >
          <FanIcon type={product.type} />
        </motion.div>
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 px-4 pb-4">
        <h3
          className="text-base font-bold text-white mb-1"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {product.name}
        </h3>

        <p
          className="text-sm mb-3 leading-relaxed"
          style={{ color: 'rgba(255,255,255,0.48)', fontFamily: 'Inter, sans-serif', lineHeight: 1.6 }}
        >
          {product.description}
        </p>

        {/* Features */}
        <ul className="flex flex-col gap-1.5 mb-4">
          {product.features.map((f) => (
            <li
              key={f}
              className="flex items-center gap-2 text-xs"
              style={{ color: 'rgba(255,255,255,0.58)', fontFamily: 'Inter, sans-serif' }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#0EA5E9" strokeWidth="2.5" strokeLinecap="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              {f}
            </li>
          ))}
        </ul>

        {/* Stock */}
        <span
          className="inline-flex items-center gap-1.5 text-xs font-medium mb-3 self-start px-2.5 py-1 rounded-full"
          style={{
            background: product.stockCritical ? 'rgba(239,68,68,0.1)' : 'rgba(5,150,105,0.1)',
            color: product.stockCritical ? '#FCA5A5' : '#6EE7B7',
            border: `1px solid ${product.stockCritical ? 'rgba(239,68,68,0.2)' : 'rgba(5,150,105,0.2)'}`,
            fontFamily: 'Inter, sans-serif',
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full inline-block"
            style={{ background: product.stockCritical ? '#EF4444' : '#10B981' }}
          />
          {product.stockLabel}
        </span>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-4">
          <span
            className="text-2xl font-black text-white"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            €{product.price.toFixed(2)}
          </span>
          <span
            className="text-sm line-through"
            style={{ color: 'rgba(255,255,255,0.28)', fontFamily: 'Inter, sans-serif' }}
          >
            €{product.originalPrice.toFixed(2)}
          </span>
        </div>

        {/* Buy button */}
        <motion.button
          onClick={() => onBuyNow(product)}
          className="w-full py-3 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, #F97316 0%, #EF4444 100%)',
            border: 'none',
            boxShadow: '0 4px 20px rgba(249,115,22,0.25)',
            fontFamily: 'Inter, sans-serif',
          }}
          whileHover={{ scale: 1.02, boxShadow: '0 8px 28px rgba(249,115,22,0.4)' }}
          whileTap={{ scale: 0.97 }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
          Buy Now
        </motion.button>
      </div>
    </motion.div>
  )
}
