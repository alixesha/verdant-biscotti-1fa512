# AGENTS.md — Elire.Pk Architecture Reference

## Project Overview

A full-stack luxury eCommerce application for the Pakistani market. Built on TanStack Start (SSR React framework) deployed to Netlify. Products priced in PKR. Orders fulfilled via Cash on Delivery with WhatsApp confirmation.

## Directory Structure

```
src/
  components/
    Header.tsx          — Sticky nav with logo, search, cart icon, mobile menu
    HeroBanner.tsx      — Auto-sliding hero with 3 promotional slides
    ProductCard.tsx     — Reusable product grid card with add-to-cart
    BuyButton.tsx       — Stub (Stripe removed; use ProductCard instead)
  data/
    products.ts         — Static product catalog (fallback when Firebase is empty)
  lib/
    firebase.ts         — Firebase init + all Firestore/Auth helpers (client-side only)
    stripe.ts           — Stub (Stripe removed)
  routes/
    __root.tsx          — Root layout: Header + Footer wrapping all pages
    index.tsx           — Homepage: Hero + Categories + Products grid + WhatsApp CTA
    cart.tsx            — Cart page with quantity controls and order summary
    products/
      $productId.tsx    — Product detail with add-to-cart and WhatsApp order button
    checkout/
      index.tsx         — Checkout form (name, phone, address, city)
      success.tsx       — Order success page with delivery status steps
      cancel.tsx        — Order cancelled / back to cart page
    admin/
      login.tsx         — Firebase Auth email/password login
      dashboard.tsx     — Full CRUD for products + order status management
  store/
    cart.ts             — Zustand cart store persisted to localStorage
  styles.css            — Tailwind 4 + @theme gold/dark CSS variables + custom utilities
```

## Key Architectural Decisions

### Firebase is client-side only
`src/lib/firebase.ts` guards all Firebase calls with `typeof window === 'undefined'` checks. TanStack Start does SSR, so never import Firebase in server-side code paths or `createServerFn` handlers.

### Products: static fallback + Firestore
On page load, the app tries to fetch products from Firestore. If Firebase isn't configured or returns empty, it falls back to `src/data/products.ts`. This keeps the site fully browsable before Firebase is set up.

### Cart: Zustand + localStorage
`src/store/cart.ts` uses Zustand `persist` middleware with the key `elire-cart`. Works purely client-side.

### Admin authentication
Admin routes (`/admin/login`, `/admin/dashboard`) use Firebase Authentication. The dashboard checks `onAuthStateChanged` and redirects to `/admin/login` if unauthenticated. No server-side session; purely client-side Firebase Auth.

### Theming
Tailwind CSS 4 uses CSS custom properties in `@theme {}` block in `styles.css`. Gold: `--color-gold: #d4af37`. Background: `--color-dark: #0a0a0a`. Utility classes: `bg-gold`, `text-gold`, `bg-dark`, `bg-dark-card`, etc. `.gold-gradient` and `.gold-text-gradient` are custom CSS classes.

### WhatsApp Integration
WhatsApp button: `https://wa.me/923264913247?text=...`. Pre-fills order details. Used on product pages, cart, and checkout.

## Coding Conventions

- TypeScript strict mode — all components are typed
- `@/` path alias maps to `src/`
- Components: PascalCase files
- Routes: file-based with TanStack Router conventions
- Firebase operations gracefully catch errors (unconfigured Firebase is a valid dev state)

## Environment Variables

All Firebase config via `VITE_FIREBASE_*` prefix (Vite exposes these client-side). See README.md.

## Adding New Categories or Products

- Static products: edit `src/data/products.ts` (update `category` type union too)
- Firestore products: use the admin dashboard at `/admin/dashboard`
- Category filter pills: update `CATEGORIES` array in `src/routes/index.tsx`
- Category cards: update `catIcons` map in `src/routes/index.tsx`
