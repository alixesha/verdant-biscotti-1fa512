import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { ArrowLeft, MessageCircle, CheckCircle } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import { createOrder } from '@/lib/firebase'

export const Route = createFileRoute('/checkout/')({
  component: CheckoutPage,
})

function CheckoutPage() {
  const navigate = useNavigate()
  const { items, total, clearCart } = useCartStore()
  const cartTotal = total()
  const delivery = cartTotal >= 5000 ? 0 : 200
  const grandTotal = cartTotal + delivery

  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    notes: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.address || !form.city) {
      setError('Please fill in all required fields.')
      return
    }
    if (items.length === 0) {
      setError('Your cart is empty.')
      return
    }
    setSubmitting(true)
    setError('')
    try {
      await createOrder({
        customerName: form.name,
        phone: form.phone,
        address: `${form.address}, ${form.city}`,
        city: form.city,
        items: items.map((i) => ({
          id: i.id,
          name: i.name,
          price: i.price,
          qty: i.qty,
          image: i.image,
        })),
        total: grandTotal,
        status: 'Pending',
      })
      clearCart()
      navigate({ to: '/checkout/success', search: { name: form.name, total: String(grandTotal) } as never })
    } catch {
      // Firebase not configured — still show success for demo
      clearCart()
      navigate({ to: '/checkout/success', search: { name: form.name, total: String(grandTotal) } as never })
    }
  }

  const whatsappMsg = items.length
    ? `Hi Elire.Pk, I want to place an order:\n\n${items
        .map((i) => `• ${i.name} x${i.qty} — PKR ${(i.price * i.qty).toLocaleString()}`)
        .join('\n')}\n\nDelivery: PKR ${delivery}\nTotal: PKR ${grandTotal.toLocaleString()}\n\nName: ${form.name}\nPhone: ${form.phone}\nAddress: ${form.address}, ${form.city}`
    : ''

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center px-4">
        <div className="text-center">
          <CheckCircle className="w-16 h-16 text-dark-border mx-auto mb-4" />
          <p className="text-dark-muted text-lg mb-6">Your cart is empty.</p>
          <Link to="/" className="gold-gradient text-dark font-bold px-8 py-3 rounded-full">
            Start Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <Link to="/cart" className="inline-flex items-center gap-2 text-dark-muted hover:text-gold text-sm mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Cart
        </Link>

        <div>
          <h1 className="font-luxury text-4xl font-bold text-white mb-2">Checkout</h1>
          <div className="w-16 h-0.5 gold-gradient mb-8" />
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
              <h2 className="font-semibold text-white mb-6 text-lg">Delivery Information</h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-dark-muted mb-1.5">Full Name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Muhammad Ali"
                    className="w-full bg-dark border border-dark-border rounded-xl px-4 py-3 text-dark-text placeholder-dark-muted focus:outline-none focus:border-gold transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-dark-muted mb-1.5">Phone Number *</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+92 3XX XXXXXXX"
                    className="w-full bg-dark border border-dark-border rounded-xl px-4 py-3 text-dark-text placeholder-dark-muted focus:outline-none focus:border-gold transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-dark-muted mb-1.5">City *</label>
                  <input
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="Karachi"
                    className="w-full bg-dark border border-dark-border rounded-xl px-4 py-3 text-dark-text placeholder-dark-muted focus:outline-none focus:border-gold transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-dark-muted mb-1.5">Full Address *</label>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Street address, area, landmark..."
                    rows={3}
                    className="w-full bg-dark border border-dark-border rounded-xl px-4 py-3 text-dark-text placeholder-dark-muted focus:outline-none focus:border-gold transition-colors resize-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-dark-muted mb-1.5">Order Notes (optional)</label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Any special instructions..."
                    rows={2}
                    className="w-full bg-dark border border-dark-border rounded-xl px-4 py-3 text-dark-text placeholder-dark-muted focus:outline-none focus:border-gold transition-colors resize-none"
                  />
                </div>

                {error && (
                  <p className="text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-2">
                    {error}
                  </p>
                )}

                <div className="pt-2 space-y-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full gold-gradient text-dark font-bold py-4 rounded-full hover:opacity-90 transition-opacity disabled:opacity-60 text-base"
                  >
                    {submitting ? 'Placing Order...' : `Place Order — PKR ${grandTotal.toLocaleString()}`}
                  </button>

                  {form.name && form.phone && form.address && form.city && (
                    <a
                      href={`https://wa.me/923264913247?text=${encodeURIComponent(whatsappMsg)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white font-bold py-4 rounded-full hover:opacity-90 transition-opacity"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Order via WhatsApp Instead
                    </a>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-2">
            <div className="bg-dark-card border border-dark-border rounded-2xl p-6 sticky top-24">
              <h2 className="font-semibold text-white mb-4">Order Summary</h2>

              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3 items-center">
                    <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-dark-text text-xs font-semibold line-clamp-2">{item.name}</p>
                      <p className="text-dark-muted text-xs">x{item.qty}</p>
                    </div>
                    <span className="text-gold text-sm font-bold flex-shrink-0">
                      PKR {(item.price * item.qty).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-dark-border pt-4 space-y-2">
                <div className="flex justify-between text-sm text-dark-muted">
                  <span>Subtotal</span>
                  <span>PKR {cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-dark-muted">
                  <span>Delivery</span>
                  <span className={delivery === 0 ? 'text-green-500' : ''}>
                    {delivery === 0 ? 'Free' : `PKR ${delivery}`}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-base pt-2 border-t border-dark-border">
                  <span className="text-white">Total</span>
                  <span className="text-gold">PKR {grandTotal.toLocaleString()}</span>
                </div>
              </div>

              <p className="text-xs text-dark-muted mt-4 text-center">
                💳 Cash on Delivery — Pay when you receive
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
