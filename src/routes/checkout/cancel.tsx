import { Link, createFileRoute } from '@tanstack/react-router'
import { XCircle } from 'lucide-react'

export const Route = createFileRoute('/checkout/cancel')({
  component: CheckoutCancel,
})

function CheckoutCancel() {
  return (
    <div className="min-h-screen bg-dark flex items-center justify-center px-4">
      <div className="text-center max-w-lg w-full">
        <div className="w-24 h-24 rounded-full bg-red-500/10 border-2 border-red-500/40 flex items-center justify-center mx-auto mb-8">
          <XCircle className="w-12 h-12 text-red-400" />
        </div>
        <h1 className="font-luxury text-4xl font-bold text-white mb-3">Order Cancelled</h1>
        <p className="text-dark-muted mb-8">
          No worries — your cart is still saved. You can resume your order any time.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/cart" className="gold-gradient text-dark font-bold px-8 py-3.5 rounded-full hover:opacity-90 transition-opacity">
            Back to Cart
          </Link>
          <Link to="/" className="border border-dark-border text-dark-muted font-semibold px-8 py-3.5 rounded-full hover:border-gold/50 hover:text-gold transition-all">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
