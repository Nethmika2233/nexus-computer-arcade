import { useEffect, useState } from 'react'
import { CheckCircle2, CalendarCheck, Wrench, Building2 } from 'lucide-react'
import { apiFetch } from '../utils/api'
import PageHero from '../components/PageHero'
import { formatPrice, generateOrderId } from '../utils/format'
import { useCart } from '../context/CartContext'
import { isValidEmail, isValidPhone } from '../utils/validation'

const DEVICE_OPTIONS = ['Desktop PC', 'Laptop', 'Gaming PC', 'All-in-One', 'Other']

const emptyBookingForm = {
  name: '',
  email: '',
  phone: '',
  device: DEVICE_OPTIONS[0],
  service: '',
  address: '',
  preferredDate: '',
  notes: '',
}

export default function Services() {
  const { addItem, openCart } = useCart()
  const [repairs, setRepairs] = useState([])
  const [tiers, setTiers] = useState([])
  const [form, setForm] = useState(emptyBookingForm)
  const [errors, setErrors] = useState({})
  const [booking, setBooking] = useState(null)

  useEffect(() => {
    apiFetch('/api/services/repairs').then(({ repairs }) => {
      setRepairs(repairs)
      setForm((prev) => ({ ...prev, service: repairs[0]?.id || '' }))
    })
    apiFetch('/api/services/contracts').then(({ tiers }) => setTiers(tiers))
  }, [])

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function validate() {
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.'
    if (!isValidEmail(form.email)) next.email = 'Please enter a valid email address.'
    if (!isValidPhone(form.phone)) next.phone = 'Please enter a valid phone number.'
    if (form.address.trim().length < 8) next.address = 'Please enter your full address.'
    return next
  }

  function submitBooking(e) {
    e.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    const service = repairs.find((s) => s.id === form.service)
    setBooking({
      reference: generateOrderId(),
      name: form.name,
      service,
      device: form.device,
      address: form.address,
      preferredDate: form.preferredDate,
    })
  }

  function resetBooking() {
    setBooking(null)
    setForm((prev) => ({ ...emptyBookingForm, service: repairs[0]?.id || '' }))
    setErrors({})
  }

  function subscribeToTier(tier) {
    addItem(
      {
        id: `contract-${tier.id}`,
        name: `${tier.name} Support Contract`,
        price: tier.price,
        category: 'parts',
        meta: `${tier.period} · ${tier.seats}`,
      },
      1,
    )
    openCart()
  }

  return (
    <div>
      <PageHero
        eyebrow="Services"
        title="Repairs, upgrades & ongoing SMB support"
        subtitle="Transparent pricing, mobile repair bookings, and subscription support plans for growing businesses."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center gap-2 mb-8">
          <div className="hex-clip w-9 h-9 bg-slate-900 flex items-center justify-center">
            <Wrench size={18} className="text-orange-400" />
          </div>
          <h2 className="font-heading font-bold text-2xl text-slate-900">Repair & Upgrade Pricing</h2>
        </div>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-slate-100 text-slate-500 text-left">
              <tr>
                <th className="px-5 py-3 font-medium">Service</th>
                <th className="px-5 py-3 font-medium">Est. Duration</th>
                <th className="px-5 py-3 font-medium">Notes</th>
                <th className="px-5 py-3 font-medium text-right">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {repairs.map((service) => (
                <tr key={service.id}>
                  <td className="px-5 py-3 font-medium text-slate-900">{service.name}</td>
                  <td className="px-5 py-3 text-slate-500">{service.duration}</td>
                  <td className="px-5 py-3 text-slate-500">{service.note}</td>
                  <td className="px-5 py-3 text-right font-mono text-slate-900">{formatPrice(service.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="hex-clip w-9 h-9 bg-slate-900 flex items-center justify-center">
                <CalendarCheck size={18} className="text-orange-400" />
              </div>
              <h2 className="font-heading font-bold text-2xl text-slate-900">Book a Mobile Repair</h2>
            </div>

            {booking ? (
              <div className="bg-white rounded-xl border border-green-200 p-6">
                <div className="flex items-center gap-2 text-green-600 mb-3">
                  <CheckCircle2 size={22} />
                  <p className="font-heading font-semibold">Booking confirmed</p>
                </div>
                <p className="text-sm text-slate-600">
                  Thanks {booking.name}, your <strong>{booking.service.name}</strong> booking for a{' '}
                  <strong>{booking.device}</strong> is scheduled. Our technician will contact you to confirm{' '}
                  {booking.preferredDate ? `around ${booking.preferredDate}` : 'a time'} at {booking.address || 'your address'}.
                </p>
                <p className="font-mono text-sm text-slate-500 mt-3">Reference: {booking.reference}</p>
                <button
                  onClick={resetBooking}
                  className="mt-5 px-4 py-2 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium"
                >
                  Book another repair
                </button>
              </div>
            ) : (
              <form onSubmit={submitBooking} noValidate className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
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
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                    <input
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className={`w-full px-3 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.phone ? 'border-red-400' : 'border-slate-300'}`}
                    />
                    {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Device Type</label>
                    <select
                      value={form.device}
                      onChange={(e) => updateField('device', e.target.value)}
                      className="w-full px-3 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {DEVICE_OPTIONS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Service Needed</label>
                  <select
                    value={form.service}
                    onChange={(e) => updateField('service', e.target.value)}
                    className="w-full px-3 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {repairs.map((s) => (
                      <option key={s.id} value={s.id}>{s.name} — {formatPrice(s.price)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                  <input
                    value={form.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    placeholder="Street, suburb, state, postcode"
                    className={`w-full px-3 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.address ? 'border-red-400' : 'border-slate-300'}`}
                  />
                  {errors.address && <p className="text-xs text-red-600 mt-1">{errors.address}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Preferred Date</label>
                  <input
                    type="date"
                    value={form.preferredDate}
                    onChange={(e) => updateField('preferredDate', e.target.value)}
                    className="w-full px-3 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Notes (optional)</label>
                  <textarea
                    value={form.notes}
                    onChange={(e) => updateField('notes', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-md bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-colors"
                >
                  Confirm Booking
                </button>
              </form>
            )}
          </div>

          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="hex-clip w-9 h-9 bg-slate-900 flex items-center justify-center">
                <Building2 size={18} className="text-orange-400" />
              </div>
              <h2 className="font-heading font-bold text-2xl text-slate-900">SMB Support Contracts</h2>
            </div>
            <div className="space-y-5">
              {tiers.map((tier) => (
                <div
                  key={tier.id}
                  className={`rounded-xl p-6 border ${
                    tier.featured ? 'border-orange-400 bg-white shadow-md ring-1 ring-orange-300' : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <h3 className="font-heading font-semibold text-lg text-slate-900">{tier.name}</h3>
                      <p className="text-xs text-slate-400">{tier.seats}</p>
                    </div>
                    {tier.featured && (
                      <span className="text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full bg-orange-100 text-orange-600 shrink-0">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-2xl font-bold text-slate-900">
                    {formatPrice(tier.price)} <span className="text-sm font-normal text-slate-400">{tier.period}</span>
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                        <CheckCircle2 size={16} className="text-blue-600 mt-0.5 shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => subscribeToTier(tier)}
                    className={`w-full mt-5 py-2.5 rounded-md font-semibold text-sm transition-colors ${
                      tier.featured
                        ? 'bg-orange-500 hover:bg-orange-600 text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    Choose {tier.name}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
