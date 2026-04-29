import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
  type Firestore,
} from 'firebase/firestore'
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged, type Auth } from 'firebase/auth'

// Replace these with your Firebase project config
// Set VITE_FIREBASE_* env vars in Netlify site settings or .env.local
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'YOUR_API_KEY',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'YOUR_PROJECT.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'YOUR_PROJECT_ID',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'YOUR_PROJECT.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '000000000000',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || 'YOUR_APP_ID',
}

let app: FirebaseApp
let db: Firestore
let auth: Auth

function getFirebaseApp() {
  if (typeof window === 'undefined') return null
  if (!app) {
    app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig)
    db = getFirestore(app)
    auth = getAuth(app)
  }
  return { app, db, auth }
}

export interface FirestoreProduct {
  id?: string
  name: string
  category: string
  price: number
  oldPrice?: number
  image: string
  description: string
  shortDescription: string
  featured?: boolean
  inStock?: boolean
  createdAt?: unknown
}

export interface Order {
  id?: string
  customerName: string
  phone: string
  address: string
  city: string
  items: Array<{ id: string | number; name: string; price: number; qty: number; image: string }>
  total: number
  status: 'Pending' | 'Processing' | 'Completed' | 'Cancelled'
  createdAt?: unknown
}

export async function getProducts(): Promise<FirestoreProduct[]> {
  const firebase = getFirebaseApp()
  if (!firebase) return []
  try {
    const q = query(collection(firebase.db, 'products'), orderBy('createdAt', 'desc'))
    const snap = await getDocs(q)
    return snap.docs.map(d => ({ id: d.id, ...d.data() } as FirestoreProduct))
  } catch {
    return []
  }
}

export async function getProduct(id: string): Promise<FirestoreProduct | null> {
  const firebase = getFirebaseApp()
  if (!firebase) return null
  try {
    const snap = await getDoc(doc(firebase.db, 'products', id))
    if (!snap.exists()) return null
    return { id: snap.id, ...snap.data() } as FirestoreProduct
  } catch {
    return null
  }
}

export async function addProduct(product: Omit<FirestoreProduct, 'id' | 'createdAt'>) {
  const firebase = getFirebaseApp()
  if (!firebase) throw new Error('Firebase not initialized')
  return addDoc(collection(firebase.db, 'products'), { ...product, createdAt: serverTimestamp() })
}

export async function updateProduct(id: string, product: Partial<FirestoreProduct>) {
  const firebase = getFirebaseApp()
  if (!firebase) throw new Error('Firebase not initialized')
  return updateDoc(doc(firebase.db, 'products', id), product)
}

export async function deleteProduct(id: string) {
  const firebase = getFirebaseApp()
  if (!firebase) throw new Error('Firebase not initialized')
  return deleteDoc(doc(firebase.db, 'products', id))
}

export async function createOrder(order: Omit<Order, 'id' | 'createdAt'>) {
  const firebase = getFirebaseApp()
  if (!firebase) throw new Error('Firebase not initialized')
  return addDoc(collection(firebase.db, 'orders'), { ...order, createdAt: serverTimestamp() })
}

export async function getOrders(): Promise<Order[]> {
  const firebase = getFirebaseApp()
  if (!firebase) return []
  try {
    const q = query(collection(firebase.db, 'orders'), orderBy('createdAt', 'desc'))
    const snap = await getDocs(q)
    return snap.docs.map(d => ({ id: d.id, ...d.data() } as Order))
  } catch {
    return []
  }
}

export async function updateOrderStatus(id: string, status: Order['status']) {
  const firebase = getFirebaseApp()
  if (!firebase) throw new Error('Firebase not initialized')
  return updateDoc(doc(firebase.db, 'orders', id), { status })
}

export async function adminLogin(email: string, password: string) {
  const firebase = getFirebaseApp()
  if (!firebase) throw new Error('Firebase not initialized')
  return signInWithEmailAndPassword(firebase.auth, email, password)
}

export async function adminLogout() {
  const firebase = getFirebaseApp()
  if (!firebase) return
  return signOut(firebase.auth)
}

export function onAdminAuthChange(callback: (user: unknown) => void) {
  const firebase = getFirebaseApp()
  if (!firebase) return () => {}
  return onAuthStateChanged(firebase.auth, callback)
}

export { getFirebaseApp }
