import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, ShoppingBag, ArrowLeft, Lock } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import ProductImage from '../components/ProductImage'
import PageHero from '../components/PageHero'
import { isValidEmail, isValidPhone } from '../utils/validation'
import { apiFetch } from '../utils/api'

const PROVINCES = [
  'Western',
  'Central',
  'Southern',
  'Northern',
  'Eastern',
  'North Western',
  'North Central',
  'Uva',
  'Sabaragamuwa',
]
const VAT_RATE = 0.18
const SHIPPING_FLAT = 3500
const FREE_SHIPPING_THRESHOLD = 100000

const initialShipping = {
  name: '',
  email: '',
  phone: '',
  address: '',
  suburb: '',
  state: PROVINCES[0],
  postcode: '',
  regional: false,
}

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const [step, setStep] = useState('details')
  const [shipping, setShipping] = useState(initialShipping)
  const [errors, setErrors] = useState({})
  const [order, setOrder] = useState(null)
  const [paymentError, setPaymentError] = useState('')
  const [processing, setProcessing] = useState(false)

  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FLAT
  const vat = subtotal * VAT_RATE
  const total = subtotal + shippingCost + vat

  function updateShipping(field, value) {
    setShipping((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function validateShipping() {
    const next = {}
    if (shipping.name.trim().length < 2) next.name = 'Please enter your full name.'
    if (!isValidEmail(shipping.email)) next.email = 'Please enter a valid email address.'
    if (!isValidPhone(shipping.phone)) next.phone = 'Please enter a valid phone number.'
    if (shipping.address.trim().length < 5) next.address = 'Please enter your street address.'
    if (shipping.suburb.trim().length < 2) next.suburb = 'Please enter your suburb or town.'
    if (shipping.postcode.trim().length < 4) next.postcode = 'Please enter a valid postcode.'
    return next
  }

  function submitDetails(e) {
    e.preventDefault()
    const nextErrors = validateShipping()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    setStep('review')
  }

  function payWithPayPal() {
    setPaymentError('')
    setProcessing(true)
    setTimeout(async () => {
      try {
        const result = await apiFetch('/api/orders', {
          method: 'POST',
          body: { items, subtotal, shippingCost, vat, total, shipping },
        })
        setOrder(result.order)
        setStep('complete')
        clearCart()
      } catch (err) {
        setPaymentError(err.message)
      } finally {
        setProcessing(false)
      }
    }, 1400)
  }

  if (items.length === 0 && step !== 'complete') {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <ShoppingBag className="mx-auto text-slate-300 mb-4" size={48} />
        <h1 className="font-heading font-bold text-2xl text-slate-900">Your cart is empty</h1>
        <p className="text-slate-500 mt-2">Add some products before checking out.</p>
        <Link to="/shop" className="inline-block mt-6 px-6 py-3 rounded-md bg-orange-500 hover:bg-orange-600 text-white font-semibold">
          Browse the Shop
        </Link>
      </div>
    )
  }

  if (step === 'complete' && order) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <CheckCircle2 className="mx-auto text-green-500 mb-4" size={56} />
          <h1 className="font-heading font-bold text-3xl text-slate-900">Order Confirmed</h1>
          <p className="text-slate-500 mt-2">Thanks {order.shipping.name}, your payment was processed successfully.</p>
          <p className="font-mono text-sm text-slate-400 mt-1">Order Reference: {order.id} &middot; {order.date}</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8">
          <h2 className="font-heading font-semibold text-lg text-slate-900 mb-4">Itemized Bill</h2>
          <ul className="divide-y divide-slate-100">
            {order.items.map((item) => (
              <li key={item.id} className="py-3 flex items-center gap-3">
                <ProductImage id={item.id} name={item.name} imageUrl={item.imageUrl} className="shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">{item.name}</p>
                  {item.meta && <p className="text-xs text-slate-500 truncate">{item.meta}</p>}
                  <p className="text-xs text-slate-400">Qty {item.qty} &times; {formatPrice(item.price)}</p>
                </div>
                <p className="font-mono text-sm font-semibold text-slate-900">{formatPrice(item.price * item.qty)}</p>
              </li>
            ))}
          </ul>

          <div className="mt-4 pt-4 border-t border-slate-200 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-slate-500">Subtotal</span><span className="font-mono">{formatPrice(order.subtotal)}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Shipping</span><span className="font-mono">{order.shippingCost === 0 ? 'Free' : formatPrice(order.shippingCost)}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">VAT (18%)</span><span className="font-mono">{formatPrice(order.vat)}</span></div>
            <div className="flex justify-between text-base font-semibold pt-2 border-t border-slate-100">
              <span>Total Paid</span><span className="font-mono">{formatPrice(order.total)}</span>
            </div>
          </div>

          <div className="mt-6 rounded-md bg-slate-50 border border-slate-200 p-4 text-sm text-slate-600">
            <p className="font-medium text-slate-900 mb-1">Shipping to</p>
            <p>{order.shipping.name}</p>
            <p>{order.shipping.address}, {order.shipping.suburb} {order.shipping.state} {order.shipping.postcode}</p>
            <p>{order.shipping.phone}</p>
          </div>
        </div>

        <div className="text-center mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link to="/shop" className="px-6 py-3 rounded-md bg-slate-900 hover:bg-slate-800 text-white font-semibold inline-block">
            Continue Shopping
          </Link>
          <Link
            to={`/track-order?ref=${encodeURIComponent(order.id)}`}
            className="px-6 py-3 rounded-md border border-slate-300 hover:border-blue-400 text-slate-700 font-semibold inline-block"
          >
            Track This Order
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      <PageHero eyebrow="Checkout" title="Complete your order" subtitle="Secure checkout powered by PayPal." />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          {step === 'details' && (
            <form onSubmit={submitDetails} noValidate className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              <h2 className="font-heading font-semibold text-lg text-slate-900 mb-2">Shipping Details</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input value={shipping.name} onChange={(e) => updateShipping('name', e.target.value)} className={`w-full px-3 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.name ? 'border-red-400' : 'border-slate-300'}`} />
                  {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                  <input type="email" value={shipping.email} onChange={(e) => updateShipping('email', e.target.value)} className={`w-full px-3 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.email ? 'border-red-400' : 'border-slate-300'}`} />
                  {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                <input value={shipping.phone} onChange={(e) => updateShipping('phone', e.target.value)} className={`w-full px-3 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.phone ? 'border-red-400' : 'border-slate-300'}`} />
                {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Street Address</label>
                <input value={shipping.address} onChange={(e) => updateShipping('address', e.target.value)} className={`w-full px-3 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.address ? 'border-red-400' : 'border-slate-300'}`} />
                {errors.address && <p className="text-xs text-red-600 mt-1">{errors.address}</p>}
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Suburb / Town</label>
                  <input value={shipping.suburb} onChange={(e) => updateShipping('suburb', e.target.value)} className={`w-full px-3 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.suburb ? 'border-red-400' : 'border-slate-300'}`} />
                  {errors.suburb && <p className="text-xs text-red-600 mt-1">{errors.suburb}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Province</label>
                  <select value={shipping.state} onChange={(e) => updateShipping('state', e.target.value)} className="w-full px-3 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    {PROVINCES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Postcode</label>
                  <input value={shipping.postcode} onChange={(e) => updateShipping('postcode', e.target.value)} className={`w-full px-3 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.postcode ? 'border-red-400' : 'border-slate-300'}`} />
                  {errors.postcode && <p className="text-xs text-red-600 mt-1">{errors.postcode}</p>}
                </div>
              </div>
              <label className="flex items-center gap-2 text-sm text-slate-600 pt-1">
                <input type="checkbox" checked={shipping.regional} onChange={(e) => updateShipping('regional', e.target.checked)} className="rounded border-slate-300" />
                This is a regional or rural delivery address
              </label>
              <button type="submit" className="w-full py-3 rounded-md bg-slate-900 hover:bg-slate-800 text-white font-semibold transition-colors">
                Continue to Review
              </button>
            </form>
          )}

          {step === 'review' && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-heading font-semibold text-lg text-slate-900">Review Order</h2>
                <button onClick={() => setStep('details')} className="text-sm text-blue-700 hover:underline flex items-center gap-1">
                  <ArrowLeft size={14} /> Edit details
                </button>
              </div>

              <ul className="divide-y divide-slate-100">
                {items.map((item) => (
                  <li key={item.id} className="py-3 flex items-center gap-3">
                    <ProductImage id={item.id} name={item.name} imageUrl={item.imageUrl} className="shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">{item.name}</p>
                      {item.meta && <p className="text-xs text-slate-500 truncate">{item.meta}</p>}
                      <p className="text-xs text-slate-400">Qty {item.qty} &times; {formatPrice(item.price)}</p>
                    </div>
                    <p className="font-mono text-sm font-semibold text-slate-900">{formatPrice(item.price * item.qty)}</p>
                  </li>
                ))}
              </ul>

              <div className="rounded-md bg-slate-50 border border-slate-200 p-4 text-sm text-slate-600">
                <p className="font-medium text-slate-900 mb-1">Shipping to</p>
                <p>{shipping.name} &middot; {shipping.phone}</p>
                <p>{shipping.address}, {shipping.suburb} {shipping.state} {shipping.postcode}</p>
              </div>

              <div className="pt-2">
                {paymentError && (
                  <div className="mb-3 rounded-md bg-red-50 border border-red-200 p-3 text-sm text-red-700">{paymentError}</div>
                )}
                <button
                  onClick={payWithPayPal}
                  disabled={processing}
                  className="w-full py-3.5 rounded-md bg-[#FFC439] hover:bg-[#f5ba2e] disabled:opacity-70 text-slate-900 font-bold transition-colors flex items-center justify-center gap-2"
                >
                  {processing ? (
                    'Processing payment...'
                  ) : (
                    <>
                      <Lock size={16} /> Pay {formatPrice(total)} with <span className="italic font-black">Pay</span><span className="italic font-black text-blue-800">Pal</span>
                    </>
                  )}
                </button>
                <p className="text-xs text-slate-400 text-center mt-2">
                  Your payment information is encrypted and processed securely by PayPal.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="font-heading font-semibold text-lg text-slate-900 mb-4">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-500">Subtotal</span><span className="font-mono">{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Shipping</span><span className="font-mono">{shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">VAT (18%)</span><span className="font-mono">{formatPrice(vat)}</span></div>
              <div className="flex justify-between text-base font-semibold pt-3 border-t border-slate-200">
                <span>Total</span><span className="font-mono">{formatPrice(total)}</span>
              </div>
            </div>
            {subtotal < FREE_SHIPPING_THRESHOLD && (
              <p className="text-xs text-slate-400 mt-3">
                Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for free shipping.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
