import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { UserPlus } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { isValidEmail } from '../utils/validation'
import PageHero from '../components/PageHero'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const redirectTo = location.state?.from || '/'

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function validate() {
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.'
    if (!isValidEmail(form.email)) next.email = 'Please enter a valid email address.'
    if (form.password.length < 8) next.password = 'Password must be at least 8 characters.'
    return next
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setServerError('')
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    setSubmitting(true)
    try {
      await register(form.name, form.email, form.password)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setServerError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <PageHero eyebrow="Account" title="Create an account" subtitle="Sign up to check out, view orders, and track your purchases." />

      <div className="max-w-md mx-auto px-4 py-14">
        <form onSubmit={handleSubmit} noValidate className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          {serverError && (
            <div className="rounded-md bg-red-50 border border-red-200 p-3 text-sm text-red-700">{serverError}</div>
          )}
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
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => updateField('password', e.target.value)}
              className={`w-full px-3 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.password ? 'border-red-400' : 'border-slate-300'}`}
            />
            {errors.password ? (
              <p className="text-xs text-red-600 mt-1">{errors.password}</p>
            ) : (
              <p className="text-xs text-slate-400 mt-1">At least 8 characters.</p>
            )}
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-md bg-orange-500 hover:bg-orange-600 disabled:opacity-70 text-white font-semibold transition-colors flex items-center justify-center gap-2"
          >
            <UserPlus size={18} /> {submitting ? 'Creating account...' : 'Create Account'}
          </button>
          <p className="text-sm text-slate-500 text-center">
            Already have an account?{' '}
            <Link to="/login" state={{ from: redirectTo }} className="text-blue-700 hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
