import { Link, createFileRoute } from '@tanstack/react-router'
import { CheckCircle, Package, MessageCircle } from 'lucide-react'

export const Route = createFileRoute('/checkout/success')({
  component: CheckoutSuccess,
})

function CheckoutSuccess() {
  const search = Route.useSearch() as { name?: string; total?: string }
  const name = search.name || 'Valued Customer'
  const total = search.total ? `PKR ${parseInt(search.total).toLocaleString()}` : ''

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center px-4">
      <div className="text-center max-w-lg w-full">
        {/* Success animation */}
        <div className="relative w-28 h-28 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full gold-gradient opacity-20 animate-ping" />
          <div className="relative w-28 h-28 rounded-full bg-gold/10 border-2 border-gold flex items-center justify-center">
            <CheckCircle className="w-14 h-14 text-gold" />
          </div>
        </div>

        <h1 className="font-luxury text-4xl font-bold text-white mb-3">
          Order Placed!
        </h1>
        <p className="text-dark-muted text-lg mb-2">
          Thank you, <span className="text-gold">{name}</span>!
        </p>
        {total && (
          <p className="text-dark-muted mb-2">
            Order Total: <span className="text-gold font-bold">{total}</span>
          </p>
        )}
        <p className="text-dark-muted mb-10">
          Your order has been received. We'll contact you on WhatsApp to confirm delivery details.
        </p>

        {/* Status steps */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {['Order Placed', 'Processing', 'Shipped', 'Delivered'].map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                i === 0 ? 'gold-gradient text-dark' : 'bg-dark-card border border-dark-border text-dark-muted'
              }`}>
                {i + 1}
              </div>
              {i < 3 && <div className="w-6 h-0.5 bg-dark-border" />}
            </div>
          ))}
        </div>

        <div className="bg-dark-card border border-dark-border rounded-2xl p-6 mb-8">
          <Package className="w-8 h-8 text-gold mx-auto mb-3" />
          <p className="text-dark-text text-sm">
            Estimated delivery: <strong className="text-white">2–5 business days</strong>
          </p>
          <p className="text-dark-muted text-xs mt-1">
            Cash on Delivery — Pay when your package arrives
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="gold-gradient text-dark font-bold px-8 py-3.5 rounded-full hover:opacity-90 transition-opacity"
          >
            Continue Shopping
          </Link>
          <a
            href="https://wa.me/923264913247?text=Hi%20Elire.Pk%2C%20I%20just%20placed%20an%20order%20and%20want%20to%20confirm%20my%20delivery"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-8 py-3.5 rounded-full hover:opacity-90 transition-opacity"
          >
            <MessageCircle className="w-4 h-4" />
            Track on WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
