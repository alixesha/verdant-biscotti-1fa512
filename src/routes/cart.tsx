import { createFileRoute, Link } from '@tanstack/react-router'
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, MessageCircle } from 'lucide-react'
import { useCartStore } from '@/store/cart'

export const Route = createFileRoute('/cart')({
  component: CartPage,
})

function CartPage() {
  const { items, removeItem, updateQty, total, clearCart } = useCartStore()
  const cartTotal = total()

  const whatsappMsg = items.length
    ? `Hi Elire.Pk, I want to place an order:\n\n${items
        .map((i) => `• ${i.name} x${i.qty} — PKR ${(i.price * i.qty).toLocaleString()}`)
        .join('\n')}\n\nTotal: PKR ${cartTotal.toLocaleString()}`
    : ''

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center px-4">
        <div className="text-center">
          <ShoppingBag className="w-20 h-20 text-dark-border mx-auto mb-6" />
          <h2 className="font-luxury text-3xl font-bold text-white mb-3">Your Cart is Empty</h2>
          <p className="text-dark-muted mb-8">Looks like you haven't added anything yet.</p>
          <Link
            to="/"
            className="gold-gradient text-dark font-bold px-8 py-3 rounded-full hover:opacity-90 transition-opacity"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <Link to="/" className="inline-flex items-center gap-2 text-dark-muted hover:text-gold text-sm mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Continue Shopping
        </Link>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-luxury text-4xl font-bold text-white">Shopping Cart</h1>
            <div className="w-16 h-0.5 gold-gradient mt-2" />
          </div>
          <button
            onClick={clearCart}
            className="text-xs text-dark-muted hover:text-red-400 transition-colors border border-dark-border hover:border-red-400 px-3 py-1.5 rounded-lg"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="bg-dark-card border border-dark-border rounded-2xl p-4 flex gap-4">
                <Link to="/products/$productId" params={{ productId: String(item.id) }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-xl flex-shrink-0"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <span className="text-gold text-xs uppercase tracking-widest">{item.category}</span>
                  <h3 className="text-dark-text font-semibold text-sm mt-0.5 mb-1 line-clamp-2">{item.name}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-gold font-bold">PKR {item.price.toLocaleString()}</span>
                    {item.oldPrice && (
                      <span className="text-dark-muted text-xs line-through">
                        PKR {item.oldPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 bg-dark border border-dark-border rounded-full">
                      <button
                        onClick={() => updateQty(item.id, item.qty - 1)}
                        className="w-8 h-8 flex items-center justify-center text-dark-muted hover:text-gold transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-dark-text text-sm font-semibold">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.id, item.qty + 1)}
                        className="w-8 h-8 flex items-center justify-center text-dark-muted hover:text-gold transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-dark-text font-bold text-sm">
                        PKR {(item.price * item.qty).toLocaleString()}
                      </span>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-dark-muted hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-dark-card border border-dark-border rounded-2xl p-6 sticky top-24">
              <h2 className="font-luxury text-xl font-bold text-white mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm text-dark-muted">
                  <span>Subtotal ({items.reduce((s, i) => s + i.qty, 0)} items)</span>
                  <span>PKR {cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-dark-muted">
                  <span>Delivery</span>
                  <span className="text-green-500">{cartTotal >= 5000 ? 'Free' : 'PKR 200'}</span>
                </div>
                <div className="border-t border-dark-border pt-3 flex justify-between font-bold">
                  <span className="text-white">Total</span>
                  <span className="text-gold text-xl">
                    PKR {(cartTotal + (cartTotal >= 5000 ? 0 : 200)).toLocaleString()}
                  </span>
                </div>
              </div>

              {cartTotal < 5000 && (
                <p className="text-xs text-dark-muted mb-4 bg-gold/10 border border-gold/20 rounded-lg p-3">
                  Add PKR {(5000 - cartTotal).toLocaleString()} more for free delivery!
                </p>
              )}

              <Link
                to="/checkout"
                className="block w-full text-center gold-gradient text-dark font-bold py-3.5 rounded-full hover:opacity-90 transition-opacity mb-3"
              >
                Proceed to Checkout
              </Link>

              <a
                href={`https://wa.me/923264913247?text=${encodeURIComponent(whatsappMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white font-bold py-3.5 rounded-full hover:opacity-90 transition-opacity text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Order via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
