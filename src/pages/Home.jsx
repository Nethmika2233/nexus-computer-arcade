import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { hasVisitedBefore } from '../utils/onboarding'
import {
  GraduationCap,
  MessageCircleQuestion,
  Headset,
  RefreshCcw,
  Truck,
  Building2,
  ArrowRight,
  Wrench,
} from 'lucide-react'
import { apiFetch } from '../utils/api'
import ProductCard from '../components/ProductCard'

const VALUE_PROPS = [
  {
    icon: GraduationCap,
    title: 'Student Pricing',
    description: 'Discounted builds and laptops with valid student ID — because assignments shouldn’t need a loan.',
  },
  {
    icon: MessageCircleQuestion,
    title: 'Free Consultations',
    description: 'Not sure what you need? Chat with our team before you buy, no obligation.',
  },
  {
    icon: Headset,
    title: 'Fast After-Sales Support',
    description: 'Local support that responds quickly when something needs fixing.',
  },
  {
    icon: RefreshCcw,
    title: 'Refurbished & Trade-In',
    description: 'Certified refurbished stock and a trade-in program to offset your next upgrade.',
  },
  {
    icon: Truck,
    title: 'Regional Delivery',
    description: 'We ship island-wide, including regional and rural addresses.',
  },
  {
    icon: Building2,
    title: 'SMB Partnerships',
    description: 'Fleet pricing and support contracts built for small and medium businesses.',
  },
]

export default function Home() {
  const [featured, setFeatured] = useState([])

  useEffect(() => {
    apiFetch('/api/products')
      .then(({ products }) => setFeatured(products.filter((p) => p.badge).slice(0, 4)))
      .catch(() => setFeatured([]))
  }, [])

  if (!hasVisitedBefore()) {
    return <Navigate to="/welcome" replace />
  }

  return (
    <div>
      <section className="relative bg-slate-900 overflow-hidden circuit-bg">
        <div className="absolute -right-24 -top-24 w-96 h-96 hex-clip bg-blue-600/20" />
        <div className="absolute -left-20 bottom-0 w-72 h-72 hex-clip bg-orange-500/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-mono text-xs tracking-widest uppercase text-orange-400 mb-4">
              Custom PCs &middot; Laptops &middot; Parts &middot; Repairs
            </p>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight">
              Power built for <span className="text-blue-400">students</span>,{' '}
              <span className="text-orange-400">pros</span> & business.
            </h1>
            <p className="mt-6 text-slate-300 text-lg max-w-xl">
              Nexus Computer Arcade builds custom gaming PCs, sells refurbished and budget machines, and keeps
              your hardware running with fast, honest support &mdash; wherever in Sri Lanka you are.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/build"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-colors"
              >
                Start a Custom Build <ArrowRight size={18} />
              </Link>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/20 transition-colors"
              >
                Browse the Shop
              </Link>
            </div>
          </div>
          <div className="relative hidden lg:flex items-center justify-center">
            <div className="hex-clip w-80 h-80 bg-gradient-to-br from-blue-600 to-orange-500 flex items-center justify-center shadow-2xl">
              <span className="font-heading font-bold text-white text-8xl">N</span>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-mono text-xs tracking-widest uppercase text-blue-600 mb-2">Why Nexus</p>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-slate-900">
            Built around how you actually buy computers
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {VALUE_PROPS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="p-6 rounded-xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-md transition-all"
            >
              <div className="hex-clip w-12 h-12 bg-slate-900 flex items-center justify-center mb-4">
                <Icon size={22} className="text-orange-400" />
              </div>
              <h3 className="font-heading font-semibold text-slate-900 mb-1.5">{title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
            <div>
              <p className="font-mono text-xs tracking-widest uppercase text-blue-600 mb-2">Featured</p>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-slate-900">Popular right now</h2>
            </div>
            <Link to="/shop" className="text-blue-700 font-medium hover:underline flex items-center gap-1">
              View all products <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-2xl bg-slate-900 circuit-bg relative overflow-hidden px-8 py-12 sm:px-16 sm:py-16 text-center">
          <div className="absolute -right-10 -bottom-10 w-48 h-48 hex-clip bg-orange-500/10" />
          <Wrench className="mx-auto text-blue-400 mb-4" size={36} />
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white">Need a repair, not a new PC?</h2>
          <p className="text-slate-300 mt-3 max-w-xl mx-auto">
            Book a mobile repair or explore SMB support contracts &mdash; fast turnarounds, transparent pricing.
          </p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-md bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-colors"
          >
            View Services <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}
