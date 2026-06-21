import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import FanReveal from './components/FanReveal'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ProductGrid from './components/ProductGrid'
import CTASection from './components/CTASection'
import OrderModal from './components/OrderModal'
import type { Product } from './types'

export default function App() {
  const [introComplete, setIntroComplete] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [orderSuccess, setOrderSuccess] = useState(false)

  const openCheckout = (product: Product | null = null) => {
    setSelectedProduct(product)
    setOrderSuccess(false)
    setCheckoutOpen(true)
  }

  const closeCheckout = () => {
    setCheckoutOpen(false)
    setSelectedProduct(null)
    setOrderSuccess(false)
  }

  return (
    <div className="min-h-screen" style={{ background: '#030711' }}>
      {/* ── Cinematic fan-blade intro ── */}
      <AnimatePresence mode="wait">
        {!introComplete && (
          <FanReveal key="intro" onComplete={() => setIntroComplete(true)} />
        )}
      </AnimatePresence>

      {/* ── Main site ── */}
      <AnimatePresence>
        {introComplete && (
          <motion.div
            key="site"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <Navbar onBuyNow={() => openCheckout()} />
            <HeroSection onBuyNow={() => openCheckout()} />
            <ProductGrid onBuyNow={openCheckout} />
            <CTASection onBuyNow={() => openCheckout()} />

            {/* Footer */}
            <footer
              className="py-8 px-6 text-center"
              style={{
                borderTop: '1px solid rgba(255,255,255,0.05)',
                background: '#030711',
              }}
            >
              <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <motion.span
                  className="text-lg font-black tracking-[0.2em] text-white"
                  style={{ fontFamily: '"Bebas Neue", sans-serif' }}
                  animate={{ opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  COOLWAVE
                </motion.span>
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.2)', fontFamily: 'Inter, sans-serif' }}>
                  © {new Date().getFullYear()} CoolWave. Fast delivery across France.
                </p>
                <div className="flex gap-5">
                  {['Legal', 'Privacy', 'Contact'].map((link) => (
                    <a
                      key={link}
                      href="#"
                      className="text-xs transition-colors duration-200 cursor-pointer"
                      style={{ color: 'rgba(255,255,255,0.25)', fontFamily: 'Inter, sans-serif', textDecoration: 'none' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.25)')}
                    >
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Checkout modal ── */}
      <AnimatePresence>
        {checkoutOpen && (
          <OrderModal
            key="checkout"
            product={selectedProduct}
            onClose={closeCheckout}
            onSubmit={() => setOrderSuccess(true)}
            orderSuccess={orderSuccess}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
