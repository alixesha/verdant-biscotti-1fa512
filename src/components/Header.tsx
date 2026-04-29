import { Link, useNavigate } from '@tanstack/react-router'
import { ShoppingCart, Search, Menu, X, Crown } from 'lucide-react'
import { useState } from 'react'
import { useCartStore } from '@/store/cart'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const itemCount = useCartStore((s) => s.itemCount())
  const navigate = useNavigate()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate({ to: '/', search: { q: searchQuery.trim() } as never })
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Clothes', to: '/', search: { category: 'Clothes' } },
    { label: 'Watches', to: '/', search: { category: 'Watches' } },
    { label: 'Perfume', to: '/', search: { category: 'Perfume' } },
    { label: 'Beauty', to: '/', search: { category: 'Beauty' } },
  ]

  return (
    <header className="sticky top-0 z-50 bg-dark/95 backdrop-blur border-b border-dark-border">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <Crown className="text-gold w-6 h-6" />
            <span className="font-luxury text-xl font-bold gold-text-gradient">Elire.Pk</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                search={link.search as never}
                className="text-sm text-dark-muted hover:text-gold transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Search bar desktop */}
            <div className="hidden md:flex">
              {searchOpen ? (
                <form onSubmit={handleSearch} className="flex items-center gap-2">
                  <input
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="bg-dark-card border border-dark-border rounded-lg px-3 py-1.5 text-sm text-dark-text placeholder-dark-muted focus:outline-none focus:border-gold w-48"
                  />
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="text-dark-muted hover:text-gold"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="text-dark-muted hover:text-gold transition-colors"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Cart */}
            <Link to="/cart" className="relative text-dark-muted hover:text-gold transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold text-dark text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden text-dark-muted hover:text-gold"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="md:hidden pb-3">
          <form onSubmit={handleSearch} className="flex items-center gap-2">
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="flex-1 bg-dark-card border border-dark-border rounded-lg px-3 py-1.5 text-sm text-dark-text placeholder-dark-muted focus:outline-none focus:border-gold"
            />
            <button type="submit" className="text-gold">
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="md:hidden bg-dark-surface border-t border-dark-border px-4 py-3">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              search={link.search as never}
              onClick={() => setMenuOpen(false)}
              className="block py-2 text-dark-muted hover:text-gold transition-colors border-b border-dark-border last:border-0"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
