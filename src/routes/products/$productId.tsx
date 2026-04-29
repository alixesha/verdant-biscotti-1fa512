import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { ShoppingCart, ArrowLeft, Tag, MessageCircle } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import { ProductCard } from '@/components/ProductCard'
import staticProducts from '@/data/products'
import { getProduct, getProducts, type FirestoreProduct } from '@/lib/firebase'

export const Route = createFileRoute('/products/$productId')({
  component: ProductDetail,
})

function ProductDetail() {
  const { productId } = Route.useParams()
  const addItem = useCartStore((s) => s.addItem)

  const [product, setProduct] = useState<FirestoreProduct | null>(null)
  const [related, setRelated] = useState<FirestoreProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    async function load() {
      setLoading(true)
      const fp = await getProduct(productId)
      if (fp) {
        setProduct(fp)
        const all = await getProducts()
        setRelated(all.filter((p) => p.id !== fp.id && p.category === fp.category).slice(0, 4))
      } else {
        const sp = staticProducts.find((p) => String(p.id) === productId)
        if (sp) {
          const mapped: FirestoreProduct = { ...sp, id: String(sp.id) }
          setProduct(mapped)
          const relMapped = staticProducts
            .filter((p) => p.id !== sp.id && p.category === sp.category)
            .slice(0, 4)
            .map((p) => ({ ...p, id: String(p.id) } as FirestoreProduct))
          setRelated(relMapped)
        }
      }
      setLoading(false)
    }
    load()
  }, [productId])

  const handleAddToCart = () => {
    if (!product) return
    addItem({
      id: product.id!,
      name: product.name,
      price: product.price,
      oldPrice: product.oldPrice,
      image: product.image,
      category: product.category,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const discount = product?.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0

  const whatsappMsg = product
    ? `Hi Elire.Pk, I want to order: ${product.name} (PKR ${product.price.toLocaleString()})`
    : ''

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="skeleton rounded-2xl aspect-square" />
          <div className="space-y-4">
            <div className="skeleton h-4 w-24 rounded" />
            <div className="skeleton h-8 w-3/4 rounded" />
            <div className="skeleton h-4 w-full rounded" />
            <div className="skeleton h-4 w-full rounded" />
            <div className="skeleton h-10 w-40 rounded" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-dark-muted text-xl mb-6">Product not found.</p>
        <Link to="/" className="text-gold underline">← Back to Shop</Link>
      </div>
    )
  }

  return (
    <div className="bg-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <Link to="/" className="inline-flex items-center gap-2 text-dark-muted hover:text-gold text-sm mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Shop
        </Link>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden bg-dark-card border border-dark-border aspect-square">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {discount > 0 && (
              <div className="absolute top-4 left-4 bg-red-600 text-white text-sm font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
                <Tag className="w-3.5 h-3.5" />
                -{discount}% OFF
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <span className="text-gold text-xs uppercase tracking-widest font-semibold mb-3">
              {product.category}
            </span>
            <h1 className="font-luxury text-4xl font-bold text-white mb-4 leading-tight">
              {product.name}
            </h1>
            <p className="text-dark-muted leading-relaxed mb-6">{product.description}</p>

            <div className="flex items-end gap-4 mb-8">
              <span className="text-4xl font-bold text-gold">PKR {product.price.toLocaleString()}</span>
              {product.oldPrice && (
                <div>
                  <span className="text-dark-muted line-through text-lg">
                    PKR {product.oldPrice.toLocaleString()}
                  </span>
                  <span className="block text-green-500 text-sm font-semibold">
                    You save PKR {(product.oldPrice - product.price).toLocaleString()}
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-4 flex-wrap">
              <button
                onClick={handleAddToCart}
                className={`flex items-center gap-2 font-bold px-8 py-3.5 rounded-full transition-all ${
                  added
                    ? 'bg-green-600 text-white'
                    : 'gold-gradient text-dark hover:opacity-90'
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                {added ? 'Added to Cart!' : 'Add to Cart'}
              </button>

              <a
                href={`https://wa.me/923264913247?text=${encodeURIComponent(whatsappMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3.5 rounded-full hover:opacity-90 transition-opacity"
              >
                <MessageCircle className="w-5 h-5" />
                Order via WhatsApp
              </a>
            </div>

            <Link to="/cart" className="mt-4 text-sm text-dark-muted hover:text-gold transition-colors underline">
              View Cart →
            </Link>

            <div className="mt-8 pt-8 border-t border-dark-border grid grid-cols-2 gap-4">
              {[
                { icon: '🚚', label: 'Free Delivery', sub: 'On orders over PKR 5,000' },
                { icon: '↩️', label: 'Easy Returns', sub: '7-day return policy' },
                { icon: '🔒', label: 'Secure Payment', sub: 'Cash on Delivery available' },
                { icon: '✨', label: 'Authentic Products', sub: '100% genuine guarantee' },
              ].map((badge) => (
                <div key={badge.label} className="flex items-start gap-3">
                  <span className="text-2xl">{badge.icon}</span>
                  <div>
                    <p className="text-dark-text text-sm font-semibold">{badge.label}</p>
                    <p className="text-dark-muted text-xs">{badge.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section>
            <h2 className="font-luxury text-2xl font-bold text-white mb-2">You May Also Like</h2>
            <div className="w-12 h-0.5 gold-gradient mb-8" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard
                  key={p.id}
                  id={p.id!}
                  name={p.name}
                  category={p.category}
                  image={p.image}
                  price={p.price}
                  oldPrice={p.oldPrice}
                  shortDescription={p.shortDescription}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
