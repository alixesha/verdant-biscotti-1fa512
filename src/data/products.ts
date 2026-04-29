export interface Product {
  id: number
  name: string
  category: 'Clothes' | 'Watches' | 'Perfume' | 'Beauty'
  image: string
  description: string
  shortDescription: string
  price: number
  oldPrice?: number
  featured?: boolean
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Royal Embroidered Lawn Suit',
    category: 'Clothes',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80',
    shortDescription: 'Premium 3-piece embroidered lawn suit with intricate gold threadwork.',
    description: 'Crafted from premium quality lawn fabric, this 3-piece suit features exquisite gold embroidery on the shirt front and sleeves. Includes matching dupatta with embroidered border and plain trouser fabric. Perfect for weddings and formal occasions.',
    price: 4500,
    oldPrice: 6500,
    featured: true,
  },
  {
    id: 2,
    name: 'Silk Chiffon Anarkali',
    category: 'Clothes',
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80',
    shortDescription: 'Flowing silk chiffon anarkali with sequin detailing.',
    description: 'A breathtaking ankle-length anarkali crafted from pure silk chiffon. Features intricate sequin and bead work throughout the bodice and flared hem. Available with a matching silk dupatta. Ideal for festive celebrations.',
    price: 8900,
    oldPrice: 12000,
    featured: true,
  },
  {
    id: 3,
    name: 'Designer Denim Jacket',
    category: 'Clothes',
    image: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80',
    shortDescription: 'Premium denim jacket with custom embroidery and gold accents.',
    description: 'A contemporary take on classic denim, this jacket features hand-stitched floral embroidery and gold-tone button details. Made from heavyweight Japanese denim for long-lasting durability.',
    price: 3200,
    oldPrice: 4500,
    featured: false,
  },
  {
    id: 4,
    name: 'Classic Gold Timepiece',
    category: 'Watches',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    shortDescription: 'Luxury gold-tone mechanical watch with sapphire crystal glass.',
    description: 'An heirloom-quality timepiece featuring a Swiss-inspired movement, 18K gold-plated case, and genuine leather strap. The sapphire crystal glass ensures scratch resistance. Water resistant to 30 meters.',
    price: 15000,
    oldPrice: 22000,
    featured: true,
  },
  {
    id: 5,
    name: 'Minimalist Steel Watch',
    category: 'Watches',
    image: 'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=600&q=80',
    shortDescription: 'Elegant stainless steel watch with minimalist white dial.',
    description: 'Clean lines and premium materials define this minimalist timepiece. Features a precision quartz movement, brushed stainless steel case and bracelet, and a date display window. Water resistant to 50 meters.',
    price: 7500,
    oldPrice: 9500,
    featured: false,
  },
  {
    id: 6,
    name: 'Arabian Oud Intense',
    category: 'Perfume',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80',
    shortDescription: 'Premium Arabian oud fragrance with woody and floral notes.',
    description: 'An opulent fragrance inspired by the ancient spice routes. Opening with top notes of bergamot and saffron, transitioning to the heart of rose, oud, and amber, finishing with a base of sandalwood and musk. Long-lasting 12-hour projection.',
    price: 5500,
    oldPrice: 7800,
    featured: true,
  },
  {
    id: 7,
    name: 'Rose Mist Elixir',
    category: 'Perfume',
    image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=600&q=80',
    shortDescription: 'Delicate rose and jasmine eau de parfum, 100ml.',
    description: 'A romantic floral fragrance featuring Bulgarian rose, jasmine, and white tea. The soft musk base ensures a lasting impression throughout the day. Perfect for daily wear and gifting.',
    price: 3800,
    oldPrice: 5200,
    featured: false,
  },
  {
    id: 8,
    name: 'Luxury Skincare Gift Set',
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=80',
    shortDescription: '5-piece luxury skincare set with vitamin C serum, moisturizer & more.',
    description: 'Complete your skincare ritual with this curated luxury set. Includes vitamin C brightening serum (30ml), hydrating moisturizer (50ml), eye cream (15ml), toner (100ml), and gentle cleanser (150ml). Formulated with premium botanical ingredients.',
    price: 6500,
    oldPrice: 9200,
    featured: true,
  },
  {
    id: 9,
    name: 'Velvet Matte Lip Collection',
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1586495777744-4e6232bf2177?w=600&q=80',
    shortDescription: 'Set of 6 long-wear velvet matte lipsticks in premium shades.',
    description: 'Six exquisitely pigmented matte lipsticks curated for the modern woman. Features a comfortable velvet matte formula that lasts up to 8 hours. Enriched with vitamin E and hyaluronic acid for moisturized lips. Shades: Ruby Red, Nude Blush, Berry Wine, Coral Sunset, Deep Plum, Rose Gold.',
    price: 2800,
    oldPrice: 4200,
    featured: false,
  },
  {
    id: 10,
    name: 'Gold Fleck Foundation',
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&q=80',
    shortDescription: 'Full coverage foundation with SPF 30 and luminous finish.',
    description: 'Achieve a flawless, luminous complexion with this full-coverage foundation. Infused with 24K gold particles for a radiant glow, SPF 30 sun protection, and 24-hour wear formula. Available in 20 inclusive shades.',
    price: 1900,
    oldPrice: 2800,
    featured: true,
  },
]

export default products
