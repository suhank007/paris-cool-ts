import { motion } from 'framer-motion'
import { Wind } from 'lucide-react'

interface NavbarProps {
  onBuyNow: () => void
}

export default function Navbar({ onBuyNow }: NavbarProps) {
  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-10 py-4"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: 'rgba(3,7,17,0.65)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, ease: 'linear', repeat: Infinity }}
          style={{ filter: 'drop-shadow(0 0 8px rgba(56,189,248,0.6))' }}
        >
          <Wind size={22} color="#38BDF8" strokeWidth={2} />
        </motion.div>
        <span
          className="text-xl font-black tracking-[0.18em] text-white"
          style={{ fontFamily: '"Bebas Neue", sans-serif', letterSpacing: '0.2em' }}
        >
          COOLWAVE
        </span>
      </div>

      {/* Nav links */}
      <div className="flex items-center gap-3 md:gap-4">
        <a
          href="#products"
          className="hidden sm:block text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 cursor-pointer"
          style={{
            color: 'rgba(255,255,255,0.65)',
            fontFamily: 'Inter, sans-serif',
            textDecoration: 'none',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget
            el.style.color = 'white'
            el.style.background = 'rgba(255,255,255,0.06)'
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget
            el.style.color = 'rgba(255,255,255,0.65)'
            el.style.background = 'transparent'
          }}
        >
          See Fans
        </a>

        <motion.button
          onClick={onBuyNow}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, #F97316, #EF4444)',
            color: 'white',
            border: 'none',
            fontFamily: 'Inter, sans-serif',
            boxShadow: '0 4px 20px rgba(249,115,22,0.3)',
          }}
          whileHover={{ scale: 1.04, boxShadow: '0 8px 28px rgba(249,115,22,0.45)' }}
          whileTap={{ scale: 0.96 }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
          Buy Now
        </motion.button>
      </div>
    </motion.nav>
  )
}
