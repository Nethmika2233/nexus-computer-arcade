import { useEffect, useMemo, useState } from 'react'
import { RefreshCcw, ArrowRight } from 'lucide-react'
import { apiFetch } from '../utils/api'
import PageHero from '../components/PageHero'
import { formatPrice } from '../utils/format'
import { isValidEmail } from '../utils/validation'

export default function TradeIn() {
  const [deviceTypes, setDeviceTypes] = useState([])
  const [conditions, setConditions] = useState([])
  const [ageFactors, setAgeFactors] = useState([])
  const [deviceId, setDeviceId] = useState('')
  const [conditionId, setConditionId] = useState('')
  const [ageId, setAgeId] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [contact, setContact] = useState({ name: '', email: '' })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    apiFetch('/api/trade-in-options').then(({ deviceTypes, conditions, ageFactors }) => {
      setDeviceTypes(deviceTypes)
      setConditions(conditions)
      setAgeFactors(ageFactors)
      setDeviceId(deviceTypes[0]?.id || '')
      setConditionId(conditions[0]?.id || '')
      setAgeId(ageFactors[0]?.id || '')
    })
  }, [])

  const device = deviceTypes.find((d) => d.id === deviceId)
  const condition = conditions.find((c) => c.id === conditionId)
  const age = ageFactors.find((a) => a.id === ageId)

  const estimate = useMemo(() => {
    if (!device || !condition || !age) return 0
    const value = device.baseValue * condition.multiplier * age.multiplier
    return Math.round(value / 500) * 500
  }, [device, condition, age])

  function updateContact(field, value) {
    setContact((c) => ({ ...c, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const nextErrors = {}
    if (contact.name.trim().length < 2) nextErrors.name = 'Please enter your full name.'
    if (!isValidEmail(contact.email)) nextErrors.email = 'Please enter a valid email address.'
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    setSubmitted(true)
  }

  if (!device || !condition || !age) {
    return (
      <div>
        <PageHero
          eyebrow="Trade-In"
          title="Estimate your trade-in value"
          subtitle="Tell us about your device and condition for an instant, no-obligation estimate."
        />
        <div className="max-w-4xl mx-auto px-4 py-24 text-center text-slate-400">Loading...</div>
      </div>
    )
  }

  return (
    <div>
      <PageHero
        eyebrow="Trade-In"
        title="Estimate your trade-in value"
        subtitle="Tell us about your device and condition for an instant, no-obligation estimate."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <form onSubmit={handleSubmit} noValidate className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Device Type</label>
              <select
                value={deviceId}
                onChange={(e) => setDeviceId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {deviceTypes.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Condition</label>
              <select
                value={conditionId}
                onChange={(e) => setConditionId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {conditions.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Age</label>
              <select
                value={ageId}
                onChange={(e) => setAgeId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {ageFactors.map((a) => (
                  <option key={a.id} value={a.id}>{a.name}</option>
                ))}
              </select>
            </div>

            {!submitted ? (
              <>
                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Your Name</label>
                    <input
                      value={contact.name}
                      onChange={(e) => updateContact('name', e.target.value)}
                      className={`w-full px-3 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.name ? 'border-red-400' : 'border-slate-300'}`}
                    />
                    {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                    <input
                      type="email"
                      value={contact.email}
                      onChange={(e) => updateContact('email', e.target.value)}
                      className={`w-full px-3 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.email ? 'border-red-400' : 'border-slate-300'}`}
                    />
                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-md bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  Submit Trade-In Request <ArrowRight size={18} />
                </button>
              </>
            ) : (
              <div className="rounded-md bg-green-50 border border-green-200 p-4 text-sm text-green-700">
                Thanks {contact.name}! Your estimate has been sent to {contact.email}. Bring your device in-store or
                arrange regional pickup and we'll confirm the final value on inspection.
              </div>
            )}
          </form>

          <div className="bg-slate-900 circuit-bg rounded-xl p-8 text-center relative overflow-hidden">
            <div className="absolute -right-8 -top-8 w-32 h-32 hex-clip bg-blue-600/20" />
            <RefreshCcw className="mx-auto text-orange-400 mb-4" size={32} />
            <p className="font-mono text-xs uppercase tracking-widest text-slate-400 mb-2">Estimated Value</p>
            <p className="font-mono font-bold text-5xl text-white">{formatPrice(estimate)}</p>
            <p className="text-slate-400 text-sm mt-4 max-w-xs mx-auto">
              Final value confirmed after a free in-store or mail-in inspection. Estimate updates live as you change
              your answers.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
