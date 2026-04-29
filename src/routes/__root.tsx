import { HeadContent, Scripts, createRootRoute, Outlet } from '@tanstack/react-router'
import { Header } from '@/components/Header'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Elire.Pk — Luxury Fashion & Lifestyle' },
      { name: 'description', content: 'Premium fashion, watches, perfumes and beauty products at Elire.Pk. Shop the finest luxury brands in Pakistan.' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-dark text-dark-text min-h-screen">
        <Header />
        <main>{children}</main>
        <Footer />
        <Scripts />
      </body>
    </html>
  )
}

function Footer() {
  return (
    <footer className="bg-dark-surface border-t border-dark-border mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="font-luxury text-2xl font-bold gold-text-gradient">Elire.Pk</span>
            </div>
            <p className="text-dark-muted text-sm leading-relaxed">
              Pakistan's premier luxury fashion & lifestyle destination. Curated for the discerning few.
            </p>
          </div>
          <div>
            <h4 className="text-gold font-semibold mb-4 text-sm uppercase tracking-widest">Shop</h4>
            <ul className="space-y-2 text-sm text-dark-muted">
              {['Clothes', 'Watches', 'Perfume', 'Beauty'].map((cat) => (
                <li key={cat}>
                  <a href={`/?category=${cat}`} className="hover:text-gold transition-colors">{cat}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-gold font-semibold mb-4 text-sm uppercase tracking-widest">Support</h4>
            <ul className="space-y-2 text-sm text-dark-muted">
              <li><a href="#" className="hover:text-gold transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-gold font-semibold mb-4 text-sm uppercase tracking-widest">Contact</h4>
            <div className="space-y-2 text-sm text-dark-muted">
              <p>WhatsApp: +92 326 4913247</p>
              <p>Available: Mon–Sat 9am–9pm</p>
              <a
                href="https://wa.me/923264913247?text=Hi%20Elire.Pk%2C%20I%20have%20a%20query"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 gold-gradient text-dark text-xs font-bold px-4 py-2 rounded-full mt-2 hover:opacity-90 transition-opacity"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-dark-border mt-10 pt-6 text-center text-dark-muted text-xs">
          <p>© {new Date().getFullYear()} Elire.Pk — All rights reserved. Crafted with luxury in mind.</p>
        </div>
      </div>
    </footer>
  )
}
