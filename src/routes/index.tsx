import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState, useEffect, useMemo } from 'react'
import { Filter, Sparkles } from 'lucide-react'
import { HeroBanner } from '@/components/HeroBanner'
import { ProductCard } from '@/components/ProductCard'
import staticProducts, { type Product } from '@/data/products'
import { getProducts, type FirestoreProduct } from '@/lib/firebase'

const CATEGORIES = ['All', 'Clothes', 'Watches', 'Perfume', 'Beauty'] as const

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const navigate = useNavigate()
  const search = Route.useSearch() as { category?: string; q?: string }
  const selectedCategory = search.category || 'All'
  const searchQuery = search.q || ''

  const [firebaseProducts, setFirebaseProducts] = useState<FirestoreProduct[]>([])
  const [loadingFirebase, setLoadingFirebase] = useState(true)

  useEffect(() => {
    getProducts()
      .then(setFirebaseProducts)
      .finally(() => setLoadingFirebase(false))
  }, [])

  // Merge firebase products with static (firebase takes priority)
  const allProducts = useMemo(() => {
    if (firebaseProducts.length > 0) return firebaseProducts
    return staticProducts.map((p) => ({ ...p, id: String(p.id) })) as unknown as FirestoreProduct[]
  }, [firebaseProducts])

  const filtered = useMemo(() => {
    let list = allProducts
    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory)
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDescription?.toLowerCase().includes(q)
      )
    }
    return list
  }, [allProducts, selectedCategory, searchQuery])

  const featured = useMemo(() => allProducts.filter((p) => p.featured), [allProducts])

  const setCategory = (cat: string) => {
    navigate({ to: '/', search: cat === 'All' ? {} : { category: cat } } as never)
  }

  return (
    <div className="bg-dark min-h-screen">
      {/* Hero */}
      {!searchQuery && selectedCategory === 'All' && <HeroBanner />}

      {/* Search result header */}
      {searchQuery && (
        <div className="max-w-7xl mx-auto px-4 pt-8 pb-2">
          <p className="text-dark-muted">
            Search results for <span className="text-gold font-semibold">"{searchQuery}"</span>
            {' '}— {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
          </p>
        </div>
      )}

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-luxury text-3xl font-bold text-white">
              {searchQuery ? 'Search Results' : 'Shop By Category'}
            </h2>
            <div className="w-16 h-0.5 gold-gradient mt-2" />
          </div>
        </div>

        {!searchQuery && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {(['Clothes', 'Watches', 'Perfume', 'Beauty'] as const).map((cat) => {
              const catIcons: Record<string, string> = {
                Clothes: '👗',
                Watches: '⌚',
                Perfume: '🌸',
                Beauty: '💄',
              }
              return (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`group relative bg-dark-card border rounded-2xl p-6 text-center hover:border-gold/70 transition-all duration-300 hover:shadow-lg hover:shadow-gold/10 ${
                    selectedCategory === cat ? 'border-gold' : 'border-dark-border'
                  }`}
                >
                  <div className="text-4xl mb-3">{catIcons[cat]}</div>
                  <span className={`font-semibold text-sm ${selectedCategory === cat ? 'text-gold' : 'text-dark-text group-hover:text-gold'} transition-colors`}>
                    {cat}
                  </span>
                  {selectedCategory === cat && (
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 gold-gradient rounded-full" />
                  )}
                </button>
              )
            })}
          </div>
        )}

        {/* Filter pills */}
        <div className="flex items-center gap-3 flex-wrap mb-8">
          <Filter className="w-4 h-4 text-dark-muted" />
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`text-sm px-4 py-1.5 rounded-full border transition-all ${
                selectedCategory === cat
                  ? 'gold-gradient text-dark font-semibold border-transparent'
                  : 'border-dark-border text-dark-muted hover:border-gold/50 hover:text-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products grid */}
        {loadingFirebase ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-dark-card rounded-2xl overflow-hidden">
                <div className="skeleton aspect-[4/3]" />
                <div className="p-4 space-y-2">
                  <div className="skeleton h-3 w-16 rounded" />
                  <div className="skeleton h-4 w-3/4 rounded" />
                  <div className="skeleton h-3 w-full rounded" />
                  <div className="skeleton h-6 w-24 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-dark-muted text-lg">No products found.</p>
            <button onClick={() => navigate({ to: '/' })} className="mt-4 text-gold underline text-sm">
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <div key={product.id} className="fade-in-up">
                <ProductCard
                  id={product.id!}
                  name={product.name}
                  category={product.category}
                  image={product.image}
                  price={product.price}
                  oldPrice={product.oldPrice}
                  shortDescription={product.shortDescription}
                  featured={product.featured}
                />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Featured section */}
      {!searchQuery && selectedCategory === 'All' && featured.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 pb-16">
          <div className="flex items-center gap-3 mb-8">
            <Sparkles className="text-gold w-5 h-5" />
            <div>
              <h2 className="font-luxury text-3xl font-bold text-white">Featured Products</h2>
              <div className="w-16 h-0.5 gold-gradient mt-2" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id!}
                name={product.name}
                category={product.category}
                image={product.image}
                price={product.price}
                oldPrice={product.oldPrice}
                shortDescription={product.shortDescription}
                featured={product.featured}
              />
            ))}
          </div>
        </section>
      )}

      {/* WhatsApp CTA */}
      <section className="bg-dark-surface border-t border-b border-dark-border py-14 mb-0">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="font-luxury text-3xl text-white mb-3">Need Help Finding the Perfect Item?</h3>
          <p className="text-dark-muted mb-8">Our fashion consultants are available on WhatsApp to assist you.</p>
          <a
            href="https://wa.me/923264913247?text=Hi%20Elire.Pk%2C%20I%20need%20help%20finding%20a%20product"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] text-white font-bold px-8 py-4 rounded-full hover:opacity-90 transition-opacity text-base"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  )
}
