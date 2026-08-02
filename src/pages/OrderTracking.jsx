import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PackageSearch, CheckCircle2, Circle, Truck } from 'lucide-react'
import PageHero from '../components/PageHero'
import ProductImage from '../components/ProductImage'
import { formatPrice } from '../utils/format'
import { apiFetch } from '../utils/api'

const STATUS_STEPS = ['Processing', 'Shipped', 'Out for Delivery', 'Delivered']

function getSimulatedStatus(order) {
  const minutesElapsed = (Date.now() - order.timestamp) / 60000
  if (minutesElapsed < 1) return STATUS_STEPS[0]
  if (minutesElapsed < 3) return STATUS_STEPS[1]
  if (minutesElapsed < 6) return STATUS_STEPS[2]
  return STATUS_STEPS[3]
}

export default function OrderTracking() {
  const [searchParams] = useSearchParams()
  const [reference, setReference] = useState(searchParams.get('ref') || '')
  const [result, setResult] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function loadRecent() {
      try {
        const { orders } = await apiFetch('/api/orders/mine')
        setRecentOrders(orders)
      } catch {
        setRecentOrders([])
      }
    }
    loadRecent()
    const ref = searchParams.get('ref')
    if (ref) lookupOrder(ref)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function lookupOrder(ref) {
    setLoading(true)
    setNotFound(false)
    try {
      const { order } = await apiFetch(`/api/orders/ref/${encodeURIComponent(ref)}`)
      setResult(order)
    } catch {
      setResult(null)
      setNotFound(true)
    } finally {
      setLoading(false)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    lookupOrder(reference)
  }

  const currentStatus = result ? getSimulatedStatus(result) : null
  const currentStepIndex = currentStatus ? STATUS_STEPS.indexOf(currentStatus) : -1

  return (
    <div>
      <PageHero
        eyebrow="Order Tracking"
        title="Track your order"
        subtitle="Enter your order reference number to see its current status and itemized bill."
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col sm:flex-row gap-3">
          <input
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="e.g. NCA-XXXXXXX-1234"
            className="flex-1 px-3 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 rounded-md bg-orange-500 hover:bg-orange-600 disabled:opacity-70 text-white font-semibold transition-colors flex items-center justify-center gap-2"
          >
            <PackageSearch size={18} /> {loading ? 'Searching...' : 'Track Order'}
          </button>
        </form>

        {notFound && (
          <div className="mt-4 rounded-md bg-red-50 border border-red-200 p-4 text-sm text-red-700">
            No order found with reference "{reference}" on your account. Double-check the reference number from your
            confirmation, or make sure you're signed in with the account that placed the order.
          </div>
        )}

        {result && (
          <div className="mt-8 bg-white rounded-xl border border-slate-200 p-6 sm:p-8">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-6">
              <div>
                <p className="font-mono text-sm text-slate-500">Order {result.id}</p>
                <p className="text-xs text-slate-400">Placed {result.date}</p>
              </div>
              <span className="text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full bg-blue-50 text-blue-700">
                {currentStatus}
              </span>
            </div>

            <div className="flex items-center justify-between mb-8">
              {STATUS_STEPS.map((stepName, i) => (
                <div key={stepName} className="flex-1 flex flex-col items-center text-center relative">
                  {i > 0 && (
                    <div
                      className={`absolute top-3 right-1/2 w-full h-0.5 -z-10 ${
                        i <= currentStepIndex ? 'bg-blue-600' : 'bg-slate-200'
                      }`}
                    />
                  )}
                  {i < currentStepIndex ? (
                    <CheckCircle2 size={24} className="text-blue-600 bg-white" />
                  ) : i === currentStepIndex ? (
                    <Truck size={24} className="text-orange-500 bg-white" />
                  ) : (
                    <Circle size={24} className="text-slate-300 bg-white" />
                  )}
                  <p className={`mt-2 text-xs font-medium ${i <= currentStepIndex ? 'text-slate-900' : 'text-slate-400'}`}>
                    {stepName}
                  </p>
                </div>
              ))}
            </div>

            <h2 className="font-heading font-semibold text-lg text-slate-900 mb-4">Itemized Bill</h2>
            <ul className="divide-y divide-slate-100">
              {result.items.map((item) => (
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
              <div className="flex justify-between"><span className="text-slate-500">Subtotal</span><span className="font-mono">{formatPrice(result.subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Shipping</span><span className="font-mono">{result.shippingCost === 0 ? 'Free' : formatPrice(result.shippingCost)}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">VAT (18%)</span><span className="font-mono">{formatPrice(result.vat)}</span></div>
              <div className="flex justify-between text-base font-semibold pt-2 border-t border-slate-100">
                <span>Total Paid</span><span className="font-mono">{formatPrice(result.total)}</span>
              </div>
            </div>

            <div className="mt-6 rounded-md bg-slate-50 border border-slate-200 p-4 text-sm text-slate-600">
              <p className="font-medium text-slate-900 mb-1">Shipping to</p>
              <p>{result.shipping.name}</p>
              <p>{result.shipping.address}, {result.shipping.suburb} {result.shipping.state} {result.shipping.postcode}</p>
              <p>{result.shipping.phone}</p>
            </div>
          </div>
        )}

        {!result && recentOrders.length > 0 && (
          <div className="mt-10">
            <h2 className="font-heading font-semibold text-slate-900 mb-3">Your recent orders</h2>
            <ul className="space-y-2">
              {recentOrders.map((o) => (
                <li key={o.id}>
                  <button
                    onClick={() => {
                      setReference(o.id)
                      lookupOrder(o.id)
                    }}
                    className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-md border border-slate-200 bg-white hover:border-blue-400 text-left transition-colors"
                  >
                    <span>
                      <span className="font-mono text-sm text-slate-900">{o.id}</span>
                      <span className="text-xs text-slate-400 block">{o.date}</span>
                    </span>
                    <span className="font-mono text-sm font-semibold text-slate-900">{formatPrice(o.total)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
