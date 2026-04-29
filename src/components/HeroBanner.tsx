import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from '@tanstack/react-router'

const slides = [
  {
    id: 1,
    title: 'Luxury Redefined',
    subtitle: 'Up to 40% OFF on Premium Fashion',
    cta: 'Shop Now',
    category: 'Clothes',
    badge: 'MEGA SALE',
    bg: 'from-[#0a0a0a] via-[#1a1000] to-[#2a1800]',
    accent: 'Exclusive Collection',
  },
  {
    id: 2,
    title: 'Timeless Elegance',
    subtitle: 'Premium Watches Starting from PKR 7,500',
    cta: 'View Watches',
    category: 'Watches',
    badge: 'NEW ARRIVALS',
    bg: 'from-[#0a0a0a] via-[#0d0d1a] to-[#1a1a2a]',
    accent: 'Luxury Timepieces',
  },
  {
    id: 3,
    title: 'Arabian Nights',
    subtitle: 'Exquisite Perfumes — Buy 2 Get 1 Free',
    cta: 'Explore Fragrances',
    category: 'Perfume',
    badge: 'SPECIAL OFFER',
    bg: 'from-[#0a0a0a] via-[#1a000d] to-[#2a0019]',
    accent: 'Premium Fragrances',
  },
]

export function HeroBanner() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5000)
    return () => clearInterval(timer)
  }, [])

  const slide = slides[current]

  return (
    <div className={`relative min-h-[420px] md:min-h-[520px] bg-gradient-to-br ${slide.bg} overflow-hidden transition-all duration-700`}>
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, #d4af37 1px, transparent 0)',
        backgroundSize: '40px 40px',
      }} />

      {/* Gold decorative line */}
      <div className="absolute top-0 left-0 right-0 h-0.5 gold-gradient" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col items-center text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-gold/20 border border-gold/40 text-gold text-xs font-bold px-4 py-1.5 rounded-full mb-6 tracking-widest">
          {slide.badge}
        </div>

        {/* Accent line */}
        <p className="text-gold/60 text-sm tracking-[0.3em] uppercase mb-3 font-luxury italic">
          {slide.accent}
        </p>

        {/* Title */}
        <h1 className="font-luxury text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
          {slide.title.split(' ').map((word, i) => (
            <span key={i} className={i % 2 === 1 ? 'gold-text-gradient' : ''}>
              {word}{' '}
            </span>
          ))}
        </h1>

        {/* Subtitle */}
        <p className="text-dark-muted text-lg md:text-xl mb-10 max-w-xl">
          {slide.subtitle}
        </p>

        {/* CTA Buttons */}
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <Link
            to="/"
            search={{ category: slide.category } as never}
            className="gold-gradient text-dark font-bold px-8 py-3 rounded-full hover:opacity-90 transition-opacity text-sm tracking-wide"
          >
            {slide.cta}
          </Link>
          <Link
            to="/"
            className="border border-gold/40 text-gold font-semibold px-8 py-3 rounded-full hover:bg-gold/10 transition-colors text-sm"
          >
            View All Products
          </Link>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={() => setCurrent((c) => (c - 1 + slides.length) % slides.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-dark-card/80 text-gold border border-dark-border rounded-full p-2 hover:bg-gold hover:text-dark transition-all"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => setCurrent((c) => (c + 1) % slides.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-dark-card/80 text-gold border border-dark-border rounded-full p-2 hover:bg-gold hover:text-dark transition-all"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`hero-dot ${i === current ? 'active' : ''}`}
          />
        ))}
      </div>
    </div>
  )
}
