import { useEffect, useState } from 'react'
import { LayoutDashboard, Store, Package, ClipboardList, Users, ShoppingBag, Boxes, AlertTriangle, DollarSign } from 'lucide-react'
import { apiFetch } from '../../utils/api'
import { formatPrice } from '../../utils/format'
import { useAuth } from '../../context/AuthContext'
import ProfitChart from '../../components/dashboard/ProfitChart'
import ProductManager from '../../components/dashboard/ProductManager'
import OrdersPanel from '../../components/dashboard/OrdersPanel'
import SellerManager from '../../components/dashboard/SellerManager'

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'sellers', label: 'Sellers', icon: Store },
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

export default function AdminDashboard() {
  const { user } = useAuth()
  const [tab, setTab] = useState('overview')
  const [overview, setOverview] = useState(null)
  const [report, setReport] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([apiFetch('/api/admin/overview'), apiFetch('/api/seller/profit-report')])
      .then(([overviewData, reportData]) => {
        setOverview(overviewData)
        setReport(reportData.report)
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-slate-900 circuit-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <p className="font-mono text-xs tracking-widest uppercase text-orange-400 mb-2">Admin Dashboard</p>
          <h1 className="font-heading font-bold text-2xl sm:text-3xl text-white">System overview, {user?.name}</h1>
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
                  <StatCard icon={DollarSign} label="Total Revenue" value={formatPrice(overview.totalRevenue)} accent="bg-blue-600" />
                  <StatCard icon={ShoppingBag} label="Total Orders" value={overview.orderCount} accent="bg-orange-500" />
                  <StatCard icon={Users} label="Customers" value={overview.customers} accent="bg-slate-700" />
                  <StatCard icon={Store} label="Sellers" value={overview.sellers} accent="bg-blue-700" />
                  <StatCard icon={Boxes} label="Products Listed" value={overview.productCount} accent="bg-slate-700" />
                  <StatCard icon={AlertTriangle} label="Low Stock Items" value={overview.lowStockCount} accent="bg-red-500" />
                </div>
                <div>
                  <h2 className="font-heading font-semibold text-lg text-slate-900 mb-4">Monthly Profit & Loss (Whole System)</h2>
                  <ProfitChart report={report} />
                </div>
              </div>
            )}
            {tab === 'sellers' && <SellerManager />}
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
