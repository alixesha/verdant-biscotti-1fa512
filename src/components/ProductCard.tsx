import { Link } from '@tanstack/react-router'
import { ShoppingCart, Tag } from 'lucide-react'
import { useCartStore, type CartItem } from '@/store/cart'

interface ProductCardProps {
  id: string | number
  name: string
  category: string
  image: string
  price: number
  oldPrice?: number
  shortDescription?: string
  featured?: boolean
}

export function ProductCard({ id, name, category, image, price, oldPrice, shortDescription, featured }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem)

  const discount = oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const item: Omit<CartItem, 'qty'> = { id, name, price, oldPrice, image, category }
    addItem(item)
  }

  return (
    <Link
      to="/products/$productId"
      params={{ productId: String(id) }}
      className="group block bg-dark-card border border-dark-border rounded-2xl overflow-hidden hover:border-gold/50 transition-all duration-300 hover:shadow-lg hover:shadow-gold/10"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {discount > 0 && (
          <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
            <Tag className="w-3 h-3" />
            -{discount}%
          </div>
        )}
        {featured && (
          <div className="absolute top-3 right-3 gold-gradient text-dark text-xs font-bold px-2 py-1 rounded-full">
            Featured
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <span className="text-xs text-gold uppercase tracking-widest font-medium">{category}</span>
        <h3 className="font-semibold text-dark-text mt-1 mb-1 line-clamp-2 group-hover:text-gold transition-colors">
          {name}
        </h3>
        {shortDescription && (
          <p className="text-xs text-dark-muted line-clamp-2 mb-3">{shortDescription}</p>
        )}

        <div className="flex items-end justify-between mt-auto">
          <div>
            <span className="text-lg font-bold text-gold">PKR {price.toLocaleString()}</span>
            {oldPrice && (
              <span className="block text-xs text-dark-muted line-through">
                PKR {oldPrice.toLocaleString()}
              </span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-1.5 bg-gold text-dark text-sm font-semibold px-3 py-2 rounded-xl hover:bg-gold-light transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>
    </Link>
  )
}
