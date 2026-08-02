import { useEffect, useState } from 'react'
import { apiFetch } from '../../utils/api'
import { formatPrice } from '../../utils/format'

export default function OrdersPanel() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiFetch('/api/seller/orders')
      .then(({ orders }) => setOrders(orders))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <div className="text-center py-12 text-slate-400">Loading orders...</div>
  }

  if (orders.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-400">
        No orders yet.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full text-sm">
        <thead className="bg-slate-100 text-slate-500 text-left">
          <tr>
            <th className="px-4 py-3 font-medium">Reference</th>
            <th className="px-4 py-3 font-medium">Customer</th>
            <th className="px-4 py-3 font-medium">Date</th>
            <th className="px-4 py-3 font-medium">Items</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium text-right">Total</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {orders.map((o) => (
            <tr key={o.id}>
              <td className="px-4 py-3 font-mono text-xs text-slate-900">{o.id}</td>
              <td className="px-4 py-3">
                <p className="text-slate-900">{o.customerName}</p>
                <p className="text-xs text-slate-400">{o.customerEmail}</p>
              </td>
              <td className="px-4 py-3 text-slate-500">{o.date}</td>
              <td className="px-4 py-3 text-slate-500">{o.items.reduce((n, i) => n + i.qty, 0)} item(s)</td>
              <td className="px-4 py-3">
                <span className="text-xs font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                  {o.status}
                </span>
              </td>
              <td className="px-4 py-3 text-right font-mono font-semibold text-slate-900">{formatPrice(o.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
