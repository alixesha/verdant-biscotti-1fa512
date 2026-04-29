import { createFileRoute, useNavigate, Link } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import {
  Package, ShoppingBag, Plus, Edit2, Trash2, LogOut, Crown,
  CheckCircle, Clock, XCircle, ChevronDown, X, Save, Loader
} from 'lucide-react'
import {
  onAdminAuthChange, adminLogout,
  getProducts, addProduct, updateProduct, deleteProduct,
  getOrders, updateOrderStatus,
  type FirestoreProduct, type Order,
} from '@/lib/firebase'

export const Route = createFileRoute('/admin/dashboard')({
  component: AdminDashboard,
})

type Tab = 'products' | 'orders'
type ProductForm = Omit<FirestoreProduct, 'id' | 'createdAt'>

const emptyForm: ProductForm = {
  name: '',
  category: 'Clothes',
  price: 0,
  oldPrice: undefined,
  image: '',
  description: '',
  shortDescription: '',
  featured: false,
  inStock: true,
}

function AdminDashboard() {
  const navigate = useNavigate()
  const [tab, setTab] = useState<Tab>('products')
  const [products, setProducts] = useState<FirestoreProduct[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [authUser, setAuthUser] = useState<unknown>(null)

  // Product form state
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<ProductForm>(emptyForm)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')

  useEffect(() => {
    const unsub = onAdminAuthChange((user) => {
      if (!user) {
        navigate({ to: '/admin/login' })
      } else {
        setAuthUser(user)
        loadData()
      }
    })
    return unsub
  }, [navigate])

  const loadData = async () => {
    setLoading(true)
    const [prods, ords] = await Promise.all([getProducts(), getOrders()])
    setProducts(prods)
    setOrders(ords)
    setLoading(false)
  }

  const handleLogout = async () => {
    await adminLogout()
    navigate({ to: '/admin/login' })
  }

  const openAdd = () => {
    setEditingId(null)
    setForm(emptyForm)
    setFormError('')
    setShowForm(true)
  }

  const openEdit = (product: FirestoreProduct) => {
    setEditingId(product.id!)
    setForm({
      name: product.name,
      category: product.category,
      price: product.price,
      oldPrice: product.oldPrice,
      image: product.image,
      description: product.description,
      shortDescription: product.shortDescription,
      featured: product.featured ?? false,
      inStock: product.inStock ?? true,
    })
    setFormError('')
    setShowForm(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.image || !form.price) {
      setFormError('Name, image URL, and price are required.')
      return
    }
    setSaving(true)
    setFormError('')
    try {
      if (editingId) {
        await updateProduct(editingId, form)
      } else {
        await addProduct(form)
      }
      setShowForm(false)
      await loadData()
    } catch {
      setFormError('Failed to save. Check Firebase configuration.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"?`)) return
    await deleteProduct(id)
    setProducts((p) => p.filter((x) => x.id !== id))
  }

  const handleStatusChange = async (orderId: string, status: Order['status']) => {
    await updateOrderStatus(orderId, status)
    setOrders((o) => o.map((x) => (x.id === orderId ? { ...x, status } : x)))
  }

  const statusColor = (status: Order['status']) => {
    const map: Record<Order['status'], string> = {
      Pending: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30',
      Processing: 'text-blue-400 bg-blue-400/10 border-blue-400/30',
      Completed: 'text-green-400 bg-green-400/10 border-green-400/30',
      Cancelled: 'text-red-400 bg-red-400/10 border-red-400/30',
    }
    return map[status]
  }

  const totalRevenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((s, o) => s + o.total, 0)

  return (
    <div className="min-h-screen bg-dark">
      {/* Admin Header */}
      <header className="bg-dark-surface border-b border-dark-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Crown className="text-gold w-6 h-6" />
          <span className="font-luxury text-xl font-bold gold-text-gradient">Elire.Pk</span>
          <span className="text-dark-muted text-sm ml-2">Admin Panel</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/" className="text-xs text-dark-muted hover:text-gold transition-colors">
            View Store →
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-dark-muted hover:text-red-400 text-sm transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Products', value: products.length, icon: Package, color: 'text-gold' },
            { label: 'Total Orders', value: orders.length, icon: ShoppingBag, color: 'text-blue-400' },
            { label: 'Pending Orders', value: orders.filter((o) => o.status === 'Pending').length, icon: Clock, color: 'text-yellow-400' },
            { label: 'Revenue (PKR)', value: totalRevenue.toLocaleString(), icon: CheckCircle, color: 'text-green-400' },
          ].map((stat) => (
            <div key={stat.label} className="bg-dark-card border border-dark-border rounded-2xl p-5">
              <stat.icon className={`w-6 h-6 ${stat.color} mb-3`} />
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-dark-muted text-xs mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {(['products', 'orders'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all capitalize ${
                tab === t
                  ? 'gold-gradient text-dark'
                  : 'bg-dark-card border border-dark-border text-dark-muted hover:border-gold/50 hover:text-gold'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Products Tab */}
        {tab === 'products' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-semibold text-lg">Products ({products.length})</h2>
              <button
                onClick={openAdd}
                className="flex items-center gap-2 gold-gradient text-dark font-bold px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity text-sm"
              >
                <Plus className="w-4 h-4" />
                Add Product
              </button>
            </div>

            {loading ? (
              <div className="text-center py-16 text-dark-muted">
                <Loader className="w-8 h-8 animate-spin mx-auto mb-3 text-gold" />
                Loading products...
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map((product) => (
                  <div key={product.id} className="bg-dark-card border border-dark-border rounded-2xl overflow-hidden">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4">
                      <span className="text-gold text-xs uppercase tracking-widest">{product.category}</span>
                      <h3 className="text-dark-text font-semibold text-sm mt-1 mb-2 line-clamp-2">{product.name}</h3>
                      <div className="flex items-center gap-2 mb-4">
                        <span className="text-gold font-bold text-sm">PKR {product.price.toLocaleString()}</span>
                        {product.oldPrice && (
                          <span className="text-dark-muted text-xs line-through">PKR {product.oldPrice.toLocaleString()}</span>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEdit(product)}
                          className="flex-1 flex items-center justify-center gap-1.5 bg-dark border border-dark-border text-dark-muted hover:text-gold hover:border-gold/50 text-xs py-2 rounded-lg transition-all"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(product.id!, product.name)}
                          className="flex-1 flex items-center justify-center gap-1.5 bg-dark border border-dark-border text-dark-muted hover:text-red-400 hover:border-red-400/50 text-xs py-2 rounded-lg transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Orders Tab */}
        {tab === 'orders' && (
          <div>
            <h2 className="text-white font-semibold text-lg mb-4">Orders ({orders.length})</h2>
            {loading ? (
              <div className="text-center py-16 text-dark-muted">
                <Loader className="w-8 h-8 animate-spin mx-auto mb-3 text-gold" />
                Loading orders...
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-16 text-dark-muted">No orders yet.</div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="bg-dark-card border border-dark-border rounded-2xl p-5">
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div>
                        <p className="text-white font-semibold">{order.customerName}</p>
                        <p className="text-dark-muted text-sm">{order.phone}</p>
                        <p className="text-dark-muted text-xs mt-0.5">{order.address}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-gold font-bold text-lg">PKR {order.total.toLocaleString()}</p>
                        <p className="text-dark-muted text-xs">{order.items.length} item{order.items.length !== 1 ? 's' : ''}</p>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {order.items.map((item, i) => (
                        <span key={i} className="text-xs bg-dark border border-dark-border text-dark-muted px-2 py-1 rounded-lg">
                          {item.name} ×{item.qty}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between flex-wrap gap-3">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${statusColor(order.status)}`}>
                        {order.status}
                      </span>
                      <div className="relative">
                        <select
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id!, e.target.value as Order['status'])}
                          className="appearance-none bg-dark border border-dark-border text-dark-muted text-xs rounded-lg px-3 py-1.5 pr-7 focus:outline-none focus:border-gold cursor-pointer"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-dark-muted pointer-events-none" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Product Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center px-4 py-8">
          <div className="bg-dark-surface border border-dark-border rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-dark-border">
              <h2 className="font-luxury text-xl font-bold text-white">
                {editingId ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button onClick={() => setShowForm(false)} className="text-dark-muted hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-xs text-dark-muted mb-1">Product Name *</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Royal Embroidered Lawn Suit"
                  className="w-full bg-dark border border-dark-border rounded-xl px-4 py-2.5 text-dark-text placeholder-dark-muted focus:outline-none focus:border-gold text-sm"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-dark-muted mb-1">Category *</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                    className="w-full bg-dark border border-dark-border rounded-xl px-4 py-2.5 text-dark-text focus:outline-none focus:border-gold text-sm"
                  >
                    {['Clothes', 'Watches', 'Perfume', 'Beauty'].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-dark-muted mb-1">Price (PKR) *</label>
                  <input
                    type="number"
                    value={form.price || ''}
                    onChange={(e) => setForm((f) => ({ ...f, price: Number(e.target.value) }))}
                    placeholder="4500"
                    className="w-full bg-dark border border-dark-border rounded-xl px-4 py-2.5 text-dark-text placeholder-dark-muted focus:outline-none focus:border-gold text-sm"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-dark-muted mb-1">Old Price / MRP (PKR)</label>
                <input
                  type="number"
                  value={form.oldPrice || ''}
                  onChange={(e) => setForm((f) => ({ ...f, oldPrice: e.target.value ? Number(e.target.value) : undefined }))}
                  placeholder="6500 (optional)"
                  className="w-full bg-dark border border-dark-border rounded-xl px-4 py-2.5 text-dark-text placeholder-dark-muted focus:outline-none focus:border-gold text-sm"
                />
              </div>

              <div>
                <label className="block text-xs text-dark-muted mb-1">Image URL *</label>
                <input
                  value={form.image}
                  onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-dark border border-dark-border rounded-xl px-4 py-2.5 text-dark-text placeholder-dark-muted focus:outline-none focus:border-gold text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-dark-muted mb-1">Short Description</label>
                <input
                  value={form.shortDescription}
                  onChange={(e) => setForm((f) => ({ ...f, shortDescription: e.target.value }))}
                  placeholder="Brief product summary for cards"
                  className="w-full bg-dark border border-dark-border rounded-xl px-4 py-2.5 text-dark-text placeholder-dark-muted focus:outline-none focus:border-gold text-sm"
                />
              </div>

              <div>
                <label className="block text-xs text-dark-muted mb-1">Full Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  placeholder="Detailed product description..."
                  rows={3}
                  className="w-full bg-dark border border-dark-border rounded-xl px-4 py-2.5 text-dark-text placeholder-dark-muted focus:outline-none focus:border-gold text-sm resize-none"
                />
              </div>

              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
                    className="accent-[#d4af37] w-4 h-4"
                  />
                  <span className="text-sm text-dark-muted">Featured</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.inStock}
                    onChange={(e) => setForm((f) => ({ ...f, inStock: e.target.checked }))}
                    className="accent-[#d4af37] w-4 h-4"
                  />
                  <span className="text-sm text-dark-muted">In Stock</span>
                </label>
              </div>

              {formError && (
                <p className="text-red-400 text-xs bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-2">
                  {formError}
                </p>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 border border-dark-border text-dark-muted py-2.5 rounded-full hover:border-gold/50 hover:text-gold transition-all text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 gold-gradient text-dark font-bold py-2.5 rounded-full hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center justify-center gap-2 text-sm"
                >
                  {saving ? <Loader className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  {editingId ? 'Update' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
