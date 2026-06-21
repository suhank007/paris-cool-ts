import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import type { Product, OrderFormData, OrderFormErrors, PaymentMethod } from '../types'

// ─── Success View ────────────────────────────────────────────────────────────

function SuccessView({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      className="flex flex-col items-center text-center py-10 px-6"
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Animated checkmark circle */}
      <motion.div
        className="w-24 h-24 rounded-full flex items-center justify-center mb-6 relative"
        style={{ background: 'linear-gradient(135deg, #0EA5E9, #6366F1)' }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, type: 'spring', stiffness: 220, delay: 0.1 }}
      >
        <motion.svg
          width="44"
          height="44"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <motion.polyline
            points="20 6 9 17 4 12"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, delay: 0.45, ease: 'easeOut' }}
          />
        </motion.svg>

        {/* Outer glow ring */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ border: '2px solid rgba(14,165,233,0.4)' }}
          initial={{ scale: 1, opacity: 0.8 }}
          animate={{ scale: 1.6, opacity: 0 }}
          transition={{ duration: 1.2, delay: 0.5, repeat: Infinity }}
        />
      </motion.div>

      {/* Confetti dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              background: ['#38BDF8', '#F97316', '#6366F1', '#10B981', '#FB7185'][i % 5],
              left: `${12 + i * 6}%`,
              top: '18%',
            }}
            initial={{ y: 0, opacity: 1, scale: 1 }}
            animate={{ y: 260, opacity: 0, x: (i % 2 === 0 ? 1 : -1) * (20 + i * 5), scale: 0.6 }}
            transition={{ duration: 1.6, delay: 0.4 + i * 0.06, ease: 'easeOut' }}
          />
        ))}
      </div>

      <motion.h3
        className="text-3xl font-black text-white mb-2"
        style={{ fontFamily: '"Bebas Neue", sans-serif', letterSpacing: '0.05em' }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        Order Placed!
      </motion.h3>

      <motion.p
        className="text-base font-semibold mb-1"
        style={{ color: '#38BDF8', fontFamily: 'Inter, sans-serif' }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        Your order has been placed successfully.
      </motion.p>

      <motion.p
        className="text-sm mb-8 max-w-xs"
        style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'Inter, sans-serif', lineHeight: 1.65 }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        We will update you soon. Expect delivery within 24–48 hours across France.
      </motion.p>

      {/* Delivery info card */}
      <motion.div
        className="w-full max-w-xs p-4 rounded-2xl mb-6 flex items-center gap-3"
        style={{
          background: 'rgba(14,165,233,0.08)',
          border: '1px solid rgba(14,165,233,0.18)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(14,165,233,0.15)' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round">
            <rect x="1" y="3" width="15" height="13" />
            <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
            <circle cx="5.5" cy="18.5" r="2.5" />
            <circle cx="18.5" cy="18.5" r="2.5" />
          </svg>
        </div>
        <div className="text-left">
          <p className="text-sm font-bold text-white" style={{ fontFamily: 'Inter, sans-serif' }}>Estimated delivery</p>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'Inter, sans-serif' }}>24 to 48 working hours</p>
        </div>
      </motion.div>

      <motion.button
        onClick={onClose}
        className="px-8 py-3.5 rounded-full text-sm font-bold text-white cursor-pointer"
        style={{
          background: 'linear-gradient(135deg, #0EA5E9, #0369A1)',
          border: 'none',
          boxShadow: '0 6px 24px rgba(14,165,233,0.3)',
          fontFamily: 'Inter, sans-serif',
        }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        Close
      </motion.button>
    </motion.div>
  )
}

// ─── Payment option ───────────────────────────────────────────────────────────

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; desc: string; recommended?: boolean }[] = [
  { id: 'cod', label: 'Cash on Delivery', desc: 'Pay in cash when your order arrives', recommended: true },
  { id: 'card', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, CB' },
  { id: 'paypal', label: 'PayPal', desc: 'Secure PayPal checkout' },
]

// ─── Input helper ─────────────────────────────────────────────────────────────

function FormInput({
  label,
  error,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) {
  return (
    <div>
      <label
        className="block text-xs font-semibold mb-1.5"
        style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Inter, sans-serif', letterSpacing: '0.04em' }}
      >
        {label} *
      </label>
      <input
        {...props}
        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
        style={{
          background: 'rgba(255,255,255,0.05)',
          border: `1px solid ${error ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.1)'}`,
          color: 'white',
          fontFamily: 'Inter, sans-serif',
        }}
        onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(14,165,233,0.5)'; e.currentTarget.style.background = 'rgba(14,165,233,0.05)' }}
        onBlur={(e) => { e.currentTarget.style.borderColor = error ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
      />
      {error && <p className="text-xs mt-1" style={{ color: '#FCA5A5', fontFamily: 'Inter, sans-serif' }}>{error}</p>}
    </div>
  )
}

// ─── Main modal ───────────────────────────────────────────────────────────────

interface OrderModalProps {
  product: Product | null
  onClose: () => void
  onSubmit: () => void
  orderSuccess: boolean
}

export default function OrderModal({ product, onClose, onSubmit, orderSuccess }: OrderModalProps) {
  const [form, setForm] = useState<OrderFormData>({
    fullName: '', phone: '', email: '', address: '', city: '', payment: 'cod',
  })
  const [errors, setErrors] = useState<OrderFormErrors>({})
  const [submitting, setSubmitting] = useState(false)

  const set = (field: keyof OrderFormData, value: string) => {
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field as keyof OrderFormErrors]) {
      setErrors((e) => ({ ...e, [field]: undefined }))
    }
  }

  const validate = (): OrderFormErrors => {
    const e: OrderFormErrors = {}
    if (!form.fullName.trim()) e.fullName = 'Full name is required'
    if (!/^[0-9+\s]{8,}$/.test(form.phone)) e.phone = 'Enter a valid phone number'
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address'
    if (!form.address.trim()) e.address = 'Delivery address is required'
    if (!form.city.trim()) e.city = 'City is required'
    return e
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 950))
    setSubmitting(false)
    onSubmit()
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(3,7,17,0.75)', backdropFilter: 'blur(8px)' }}
      />

      {/* Modal panel */}
      <motion.div
        className="relative z-10 w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl overflow-hidden flex flex-col"
        style={{
          background: 'linear-gradient(180deg, #0C1628 0%, #071020 100%)',
          border: '1px solid rgba(255,255,255,0.07)',
          boxShadow: '0 -8px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(14,165,233,0.06), inset 0 1px 0 rgba(255,255,255,0.06)',
          maxHeight: '92vh',
        }}
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '60%', opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Drag handle (mobile) */}
        <div className="flex justify-center pt-3 pb-1 sm:hidden">
          <div className="w-10 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.12)' }} />
        </div>

        {/* Header */}
        <div
          className="sticky top-0 z-10 flex items-center justify-between px-6 py-4"
          style={{
            background: 'rgba(12,22,40,0.95)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div>
            <h2
              className="text-xl font-black text-white"
              style={{ fontFamily: '"Bebas Neue", sans-serif', letterSpacing: '0.08em' }}
            >
              {orderSuccess ? 'Order Confirmed' : 'Place Your Order'}
            </h2>
            {product && !orderSuccess && (
              <p className="text-xs mt-0.5" style={{ color: '#38BDF8', fontFamily: 'Inter, sans-serif' }}>
                {product.name} — €{product.price.toFixed(2)}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-colors duration-200"
            style={{ background: 'rgba(255,255,255,0.06)' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
            aria-label="Close"
          >
            <X size={16} color="rgba(255,255,255,0.7)" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto flex-1">
          <AnimatePresence mode="wait">
            {orderSuccess ? (
              <SuccessView key="success" onClose={onClose} />
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="px-6 py-5 flex flex-col gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <FormInput
                  label="Full Name"
                  type="text"
                  placeholder="Jean-Marie Dupont"
                  value={form.fullName}
                  onChange={(e) => set('fullName', e.target.value)}
                  error={errors.fullName}
                  autoComplete="name"
                />
                <FormInput
                  label="Phone Number"
                  type="tel"
                  placeholder="+33 6 12 34 56 78"
                  value={form.phone}
                  onChange={(e) => set('phone', e.target.value)}
                  error={errors.phone}
                  autoComplete="tel"
                />
                <FormInput
                  label="Email Address"
                  type="email"
                  placeholder="jean@example.com"
                  value={form.email}
                  onChange={(e) => set('email', e.target.value)}
                  error={errors.email}
                  autoComplete="email"
                />
                <FormInput
                  label="Delivery Address"
                  type="text"
                  placeholder="12 Rue de Rivoli, Apt 3B"
                  value={form.address}
                  onChange={(e) => set('address', e.target.value)}
                  error={errors.address}
                  autoComplete="street-address"
                />
                <FormInput
                  label="City"
                  type="text"
                  placeholder="Paris"
                  value={form.city}
                  onChange={(e) => set('city', e.target.value)}
                  error={errors.city}
                  autoComplete="address-level2"
                />

                {/* Payment */}
                <div>
                  <p
                    className="text-xs font-semibold mb-2"
                    style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Inter, sans-serif', letterSpacing: '0.04em' }}
                  >
                    PAYMENT METHOD *
                  </p>
                  <div className="flex flex-col gap-2">
                    {PAYMENT_OPTIONS.map((opt) => {
                      const selected = form.payment === opt.id
                      return (
                        <label
                          key={opt.id}
                          className="flex items-center gap-3 p-3.5 rounded-xl cursor-pointer transition-all duration-200"
                          style={{
                            border: `1.5px solid ${selected ? 'rgba(14,165,233,0.45)' : 'rgba(255,255,255,0.08)'}`,
                            background: selected ? 'rgba(14,165,233,0.08)' : 'rgba(255,255,255,0.025)',
                          }}
                        >
                          <input
                            type="radio"
                            name="payment"
                            value={opt.id}
                            checked={selected}
                            onChange={() => set('payment', opt.id)}
                            className="sr-only"
                          />
                          {/* Custom radio */}
                          <div
                            className="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                            style={{ borderColor: selected ? '#0EA5E9' : 'rgba(255,255,255,0.25)' }}
                          >
                            {selected && (
                              <motion.div
                                className="w-2 h-2 rounded-full"
                                style={{ background: '#0EA5E9' }}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ duration: 0.18 }}
                              />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span
                                className="text-sm font-semibold text-white"
                                style={{ fontFamily: 'Inter, sans-serif' }}
                              >
                                {opt.label}
                              </span>
                              {opt.recommended && (
                                <span
                                  className="text-xs px-2 py-0.5 rounded-full font-semibold"
                                  style={{ background: 'rgba(5,150,105,0.15)', color: '#6EE7B7', fontFamily: 'Inter, sans-serif' }}
                                >
                                  Recommended
                                </span>
                              )}
                            </div>
                            <p
                              className="text-xs mt-0.5"
                              style={{ color: 'rgba(255,255,255,0.38)', fontFamily: 'Inter, sans-serif' }}
                            >
                              {opt.desc}
                            </p>
                          </div>
                        </label>
                      )
                    })}
                  </div>
                </div>

                {/* Trust note */}
                <div
                  className="flex items-center gap-2.5 px-4 py-3 rounded-xl"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  <p className="text-xs" style={{ color: 'rgba(255,255,255,0.38)', fontFamily: 'Inter, sans-serif', lineHeight: 1.5 }}>
                    Secure order. Delivery in 24–48h across France. No hidden fees.
                  </p>
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2.5 cursor-pointer mt-1 mb-2"
                  style={{
                    background: submitting
                      ? 'rgba(249,115,22,0.35)'
                      : 'linear-gradient(135deg, #F97316, #EF4444)',
                    border: 'none',
                    boxShadow: submitting ? 'none' : '0 8px 32px rgba(249,115,22,0.3)',
                    fontFamily: 'Inter, sans-serif',
                  }}
                  whileHover={submitting ? {} : { scale: 1.01, boxShadow: '0 12px 40px rgba(249,115,22,0.45)' }}
                  whileTap={submitting ? {} : { scale: 0.98 }}
                >
                  {submitting ? (
                    <>
                      <motion.div
                        className="w-4 h-4 rounded-full border-2 border-white/25 border-t-white"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}
                      />
                      Processing…
                    </>
                  ) : (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      Confirm Order
                    </>
                  )}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  )
}
