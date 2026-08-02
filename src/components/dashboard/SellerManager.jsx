import { useEffect, useState } from 'react'
import { UserPlus, Trash2, Store } from 'lucide-react'
import { apiFetch } from '../../utils/api'
import { isValidEmail } from '../../utils/validation'

const emptyForm = { name: '', email: '', password: '' }

export default function SellerManager() {
  const [sellers, setSellers] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    loadSellers()
  }, [])

  function loadSellers() {
    setLoading(true)
    apiFetch('/api/admin/sellers')
      .then(({ sellers }) => setSellers(sellers))
      .finally(() => setLoading(false))
  }

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function validate() {
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Please enter a full name.'
    if (!isValidEmail(form.email)) next.email = 'Please enter a valid email address.'
    if (form.password.length < 8) next.password = 'Password must be at least 8 characters.'
    return next
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setServerError('')
    setSuccess('')
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    try {
      await apiFetch('/api/admin/sellers', { method: 'POST', body: form })
      setSuccess(`Seller account created for ${form.email}.`)
      setForm(emptyForm)
      loadSellers()
    } catch (err) {
      setServerError(err.message)
    }
  }

  async function handleRemove(id) {
    if (!confirm('Remove this seller account?')) return
    await apiFetch(`/api/admin/sellers/${id}`, { method: 'DELETE' })
    loadSellers()
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div>
        <h2 className="font-heading font-semibold text-lg text-slate-900 mb-4">Register a New Seller</h2>
        <form onSubmit={handleSubmit} noValidate className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          {serverError && <div className="rounded-md bg-red-50 border border-red-200 p-3 text-sm text-red-700">{serverError}</div>}
          {success && <div className="rounded-md bg-green-50 border border-green-200 p-3 text-sm text-green-700">{success}</div>}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
            <input
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              className={`w-full px-3 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.name ? 'border-red-400' : 'border-slate-300'}`}
            />
            {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              className={`w-full px-3 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.email ? 'border-red-400' : 'border-slate-300'}`}
            />
            {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Temporary Password</label>
            <input
              type="text"
              value={form.password}
              onChange={(e) => updateField('password', e.target.value)}
              className={`w-full px-3 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm ${errors.password ? 'border-red-400' : 'border-slate-300'}`}
            />
            {errors.password ? (
              <p className="text-xs text-red-600 mt-1">{errors.password}</p>
            ) : (
              <p className="text-xs text-slate-400 mt-1">Share this with the seller so they can sign in.</p>
            )}
          </div>
          <button type="submit" className="w-full py-3 rounded-md bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-colors flex items-center justify-center gap-2">
            <UserPlus size={18} /> Register Seller
          </button>
        </form>
      </div>

      <div>
        <h2 className="font-heading font-semibold text-lg text-slate-900 mb-4">Active Sellers</h2>
        {loading ? (
          <div className="text-center py-12 text-slate-400">Loading sellers...</div>
        ) : sellers.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-400">
            No sellers registered yet.
          </div>
        ) : (
          <ul className="space-y-2">
            {sellers.map((s) => (
              <li key={s.id} className="flex items-center justify-between gap-3 px-4 py-3 rounded-md border border-slate-200 bg-white">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="hex-clip w-9 h-9 bg-slate-900 flex items-center justify-center shrink-0">
                    <Store size={16} className="text-orange-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">{s.name}</p>
                    <p className="text-xs text-slate-400 truncate">{s.email}</p>
                  </div>
                </div>
                <button onClick={() => handleRemove(s.id)} className="p-1.5 rounded hover:bg-red-50 text-red-500 shrink-0" aria-label={`Remove ${s.name}`}>
                  <Trash2 size={15} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
