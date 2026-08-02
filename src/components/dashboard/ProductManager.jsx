import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X, AlertTriangle } from 'lucide-react'
import { apiFetch } from '../../utils/api'
import { formatPrice } from '../../utils/format'
import ProductImage from '../ProductImage'

const CATEGORY_OPTIONS = [
  { id: 'gaming-pc', label: 'Gaming PCs' },
  { id: 'refurbished', label: 'Refurbished & Budget' },
  { id: 'laptop', label: 'Laptops' },
  { id: 'parts', label: 'Parts & Accessories' },
]

const emptyForm = {
  id: '',
  name: '',
  category: CATEGORY_OPTIONS[0].id,
  price: '',
  cost: '',
  stock: '',
  badge: '',
  description: '',
  image: '',
}

export default function ProductManager() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  useEffect(() => {
    loadProducts()
  }, [])

  function loadProducts() {
    setLoading(true)
    apiFetch('/api/seller/products')
      .then(({ products }) => setProducts(products))
      .finally(() => setLoading(false))
  }

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function startAdd() {
    setForm(emptyForm)
    setEditingId(null)
    setShowForm(true)
    setError('')
  }

  function startEdit(product) {
    setForm({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      cost: product.cost,
      stock: product.stock,
      badge: product.badge || '',
      description: product.description,
      image: product.image || '',
    })
    setEditingId(product.id)
    setShowForm(true)
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const payload = {
      name: form.name,
      category: form.category,
      price: Number(form.price),
      cost: Number(form.cost),
      stock: Number(form.stock),
      badge: form.badge || null,
      description: form.description,
      image: form.image || null,
    }
    try {
      if (editingId) {
        await apiFetch(`/api/seller/products/${editingId}`, { method: 'PUT', body: payload })
      } else {
        if (!form.id.trim()) {
          setError('Please enter a unique product ID.')
          return
        }
        await apiFetch('/api/seller/products', { method: 'POST', body: { ...payload, id: form.id.trim() } })
      }
      setShowForm(false)
      loadProducts()
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Remove this product from the catalog?')) return
    await apiFetch(`/api/seller/products/${id}`, { method: 'DELETE' })
    loadProducts()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-heading font-semibold text-lg text-slate-900">Products & Inventory</h2>
        <button
          onClick={startAdd}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold transition-colors"
        >
          <Plus size={16} /> Add Product
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 p-6 mb-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-semibold text-slate-900">{editingId ? 'Edit Product' : 'New Product'}</h3>
            <button type="button" onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-600">
              <X size={20} />
            </button>
          </div>
          {error && <div className="rounded-md bg-red-50 border border-red-200 p-3 text-sm text-red-700">{error}</div>}
          <div className="grid sm:grid-cols-2 gap-4">
            {!editingId && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Product ID</label>
                <input
                  value={form.id}
                  onChange={(e) => updateField('id', e.target.value)}
                  placeholder="e.g. gpc-04"
                  className="w-full px-3 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
              <input required value={form.name} onChange={(e) => updateField('name', e.target.value)} className="w-full px-3 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
              <select value={form.category} onChange={(e) => updateField('category', e.target.value)} className="w-full px-3 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500">
                {CATEGORY_OPTIONS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Badge (optional)</label>
              <input value={form.badge} onChange={(e) => updateField('badge', e.target.value)} placeholder="e.g. Best Seller" className="w-full px-3 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Price (Rs.)</label>
              <input required type="number" min="0" value={form.price} onChange={(e) => updateField('price', e.target.value)} className="w-full px-3 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Cost (Rs.)</label>
              <input required type="number" min="0" value={form.cost} onChange={(e) => updateField('cost', e.target.value)} className="w-full px-3 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Stock</label>
              <input required type="number" min="0" value={form.stock} onChange={(e) => updateField('stock', e.target.value)} className="w-full px-3 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Image URL</label>
            <input value={form.image} onChange={(e) => updateField('image', e.target.value)} placeholder="https://..." className="w-full px-3 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
            <textarea required rows={2} value={form.description} onChange={(e) => updateField('description', e.target.value)} className="w-full px-3 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <button type="submit" className="px-5 py-2.5 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold">
            {editingId ? 'Save Changes' : 'Add Product'}
          </button>
        </form>
      )}

      {loading ? (
        <div className="text-center py-12 text-slate-400">Loading products...</div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-slate-100 text-slate-500 text-left">
              <tr>
                <th className="px-4 py-3 font-medium">Product</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium text-right">Price</th>
                <th className="px-4 py-3 font-medium text-right">Cost</th>
                <th className="px-4 py-3 font-medium text-right">Stock</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <ProductImage id={p.id} name={p.name} imageUrl={p.image} className="w-10 h-10 shrink-0" />
                      <div className="min-w-0">
                        <p className="font-medium text-slate-900 truncate max-w-[180px]">{p.name}</p>
                        <p className="font-mono text-xs text-slate-400">{p.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{CATEGORY_OPTIONS.find((c) => c.id === p.category)?.label || p.category}</td>
                  <td className="px-4 py-3 text-right font-mono">{formatPrice(p.price)}</td>
                  <td className="px-4 py-3 text-right font-mono text-slate-500">{formatPrice(p.cost)}</td>
                  <td className="px-4 py-3 text-right">
                    <span className={`font-mono ${p.stock <= 5 ? 'text-red-600 font-semibold' : 'text-slate-900'}`}>
                      {p.stock}
                    </span>
                    {p.stock <= 5 && <AlertTriangle size={13} className="inline ml-1 text-red-500" />}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => startEdit(p)} className="p-1.5 rounded hover:bg-slate-100 text-slate-500" aria-label={`Edit ${p.name}`}>
                        <Pencil size={15} />
                      </button>
                      <button onClick={() => handleDelete(p.id)} className="p-1.5 rounded hover:bg-red-50 text-red-500" aria-label={`Remove ${p.name}`}>
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
