import { useEffect, useState } from 'react'
import { LayoutDashboard, Package, ClipboardList, TrendingUp, Boxes, AlertTriangle, DollarSign } from 'lucide-react'
import { apiFetch } from '../../utils/api'
import { formatPrice } from '../../utils/format'
import { useAuth } from '../../context/AuthContext'
import ProfitChart from '../../components/dashboard/ProfitChart'
import ProductManager from '../../components/dashboard/ProductManager'
import OrdersPanel from '../../components/dashboard/OrdersPanel'

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'products', label: 'Products & Inventory', icon: Package },
  { id: 'orders', label: 'Orders', icon: ClipboardList },
]

function StatCard({ icon: Icon, label, value, accent }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs uppercase tracking-wide text-slate-400 font-medium">{label}</p>
        <div className={`hex-clip w-8 h-8 flex items-center justify-center ${accent}`}>
          <Icon size={15} className="text-white" />
        </div>
      </div>
      <p className="font-mono font-bold text-2xl text-slate-900">{value}</p>
    </div>
  )
}

export default function SellerDashboard() {
  const { user } = useAuth()
  const [tab, setTab] = useState('overview')
  const [report, setReport] = useState([])
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      apiFetch('/api/seller/profit-report'),
      apiFetch('/api/seller/products'),
      apiFetch('/api/seller/orders'),
    ])
      .then(([reportData, productsData, ordersData]) => {
        setReport(reportData.report)
        setProducts(productsData.products)
        setOrders(ordersData.orders)
      })
      .finally(() => setLoading(false))
  }, [])

  const totalRevenue = report.reduce((sum, r) => sum + r.revenue, 0)
  const totalProfit = report.reduce((sum, r) => sum + r.profit, 0)
  const lowStockCount = products.filter((p) => p.stock <= 5).length

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-slate-900 circuit-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <p className="font-mono text-xs tracking-widest uppercase text-orange-400 mb-2">Seller Dashboard</p>
          <h1 className="font-heading font-bold text-2xl sm:text-3xl text-white">Welcome back, {user?.name}</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-2 mb-8">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                tab === id ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-400'
              }`}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20 text-slate-400">Loading dashboard...</div>
        ) : (
          <>
            {tab === 'overview' && (
              <div className="space-y-8">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <StatCard icon={DollarSign} label="Total Revenue" value={formatPrice(totalRevenue)} accent="bg-blue-600" />
                  <StatCard icon={TrendingUp} label="Total Profit" value={formatPrice(totalProfit)} accent="bg-orange-500" />
                  <StatCard icon={Boxes} label="Products Listed" value={products.length} accent="bg-slate-700" />
                  <StatCard icon={AlertTriangle} label="Low Stock Items" value={lowStockCount} accent="bg-red-500" />
                </div>
                <div>
                  <h2 className="font-heading font-semibold text-lg text-slate-900 mb-4">Monthly Profit & Loss</h2>
                  <ProfitChart report={report} />
                </div>
                <div>
                  <h2 className="font-heading font-semibold text-lg text-slate-900 mb-4">Recent Orders</h2>
                  <OrdersPanel />
                </div>
              </div>
            )}
            {tab === 'products' && <ProductManager />}
            {tab === 'orders' && (
              <div>
                <h2 className="font-heading font-semibold text-lg text-slate-900 mb-4">All Orders</h2>
                <OrdersPanel />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
