# Elire.Pk — Luxury Fashion & Lifestyle eCommerce

A premium eCommerce web application for the Pakistani market, built with a luxury black-and-gold aesthetic. Features a full shopping experience with Firebase-powered backend, WhatsApp order integration, and a complete admin panel.

## Tech Stack

- **Framework**: TanStack Start (React 19 + TanStack Router v1)
- **Build**: Vite 7
- **Styling**: Tailwind CSS 4 (utility-first, CSS-variable based theming)
- **State**: Zustand (cart persistence via localStorage)
- **Backend**: Firebase Firestore (products + orders) + Firebase Auth (admin)
- **Deployment**: Netlify

## Features

- Luxury black (`#0a0a0a`) and gold (`#d4af37`) theme
- Animated hero banner with auto-sliding promotions
- Category browsing (Clothes, Watches, Perfume, Beauty)
- Product cards with discount badges and "Add to Cart"
- Cart page with quantity controls and order summary
- Checkout form with WhatsApp order button (+923264913247)
- Order success page with delivery tracking status
- Admin panel with Firebase Authentication login
- Admin dashboard: add/edit/delete products, view & update orders

## Getting Started

```bash
npm install
npm run dev
```

App runs at http://localhost:3000.

## Environment Variables

Create a `.env.local` file:

```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=000000000
VITE_FIREBASE_APP_ID=your_app_id
```

Set these same variables in Netlify **Site settings → Environment variables** for production.

### Firebase Setup

1. Create a Firebase project at https://console.firebase.google.com
2. Enable **Firestore Database** (start in test mode, then lock down rules)
3. Enable **Authentication** → Email/Password provider
4. Create an admin user via Firebase Console → Authentication → Users
5. Copy your web app config to the env vars above

### Firestore Security Rules (recommended)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{id} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /orders/{id} {
      allow create: if true;
      allow read, update: if request.auth != null;
    }
  }
}
```

## Deployment

Push to your connected Netlify site — the `netlify.toml` handles build configuration automatically.
