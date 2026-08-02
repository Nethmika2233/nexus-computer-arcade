import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { LogIn, User, Store, ShieldCheck } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import PageHero from '../components/PageHero'

const ROLES = [
  { id: 'customer', label: 'Customer', icon: User },
  { id: 'seller', label: 'Seller', icon: Store },
  { id: 'admin', label: 'Admin', icon: ShieldCheck },
]

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [role, setRole] = useState('customer')
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const redirectTo = location.state?.from || '/'

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function selectRole(id) {
    setRole(id)
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const user = await login(form.email, form.password, role)
      if (user.role === 'seller') navigate('/seller', { replace: true })
      else if (user.role === 'admin') navigate('/admin', { replace: true })
      else navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <PageHero eyebrow="Account" title="Sign in" subtitle="Sign in to check out, view orders, and track your purchases." />

      <div className="max-w-md mx-auto px-4 py-14">
        <div className="grid grid-cols-3 gap-2 mb-4">
          {ROLES.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => selectRole(id)}
              className={`flex flex-col items-center gap-1.5 py-3 rounded-lg border text-sm font-medium transition-colors ${
                role === id
                  ? 'border-blue-600 bg-blue-50 text-blue-700 ring-1 ring-blue-600'
                  : 'border-slate-200 bg-white text-slate-500 hover:border-blue-300'
              }`}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} noValidate className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          {error && (
            <div className="rounded-md bg-red-50 border border-red-200 p-3 text-sm text-red-700">{error}</div>
          )}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              className="w-full px-3 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => updateField('password', e.target.value)}
              className="w-full px-3 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-md bg-orange-500 hover:bg-orange-600 disabled:opacity-70 text-white font-semibold transition-colors flex items-center justify-center gap-2"
          >
            <LogIn size={18} /> {submitting ? 'Signing in...' : `Sign In as ${ROLES.find((r) => r.id === role).label}`}
          </button>
          {role === 'customer' && (
            <p className="text-sm text-slate-500 text-center">
              Don't have an account?{' '}
              <Link to="/register" state={{ from: redirectTo }} className="text-blue-700 hover:underline font-medium">
                Create one
              </Link>
            </p>
          )}
        </form>
      </div>
    </div>
  )
}
