import { useNavigate } from 'react-router-dom'
import { ArrowRight, GraduationCap, Wrench, RefreshCcw, Building2 } from 'lucide-react'
import { markVisited } from '../utils/onboarding'

const HIGHLIGHTS = [
  { icon: GraduationCap, label: 'Student pricing on builds & laptops' },
  { icon: Wrench, label: 'Custom PC builds with live pricing' },
  { icon: RefreshCcw, label: 'Refurbished stock & trade-ins' },
  { icon: Building2, label: 'SMB support contracts' },
]

export default function Welcome() {
  const navigate = useNavigate()

  function handleGetStarted() {
    markVisited()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-slate-900 circuit-bg flex items-center justify-center relative overflow-hidden px-4">
      <div className="absolute -right-24 -top-24 w-96 h-96 hex-clip bg-blue-600/20" />
      <div className="absolute -left-20 -bottom-20 w-72 h-72 hex-clip bg-orange-500/10" />

      <div className="relative max-w-xl w-full text-center py-16">
        <div className="hex-clip w-20 h-20 bg-gradient-to-br from-blue-600 to-orange-500 mx-auto mb-8 flex items-center justify-center shadow-2xl">
          <span className="font-heading font-bold text-white text-4xl">N</span>
        </div>

        <p className="font-mono text-xs tracking-widest uppercase text-orange-400 mb-3">Welcome to</p>
        <h1 className="font-heading font-bold text-3xl sm:text-4xl text-white leading-tight">
          Nexus <span className="text-blue-400">Computer Arcade</span>
        </h1>
        <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-md mx-auto">
          Custom gaming PCs, refurbished machines, laptops and parts &mdash; built and supported for students,
          professionals and businesses across Sri Lanka.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 max-w-md mx-auto">
          {HIGHLIGHTS.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-left px-3 py-2.5 rounded-lg bg-white/5 border border-white/10">
              <Icon size={18} className="text-blue-400 shrink-0" />
              <span className="text-xs text-slate-200">{label}</span>
            </div>
          ))}
        </div>

        <button
          onClick={handleGetStarted}
          className="mt-10 inline-flex items-center gap-2 px-8 py-3.5 rounded-md bg-orange-500 hover:bg-orange-600 text-white font-semibold text-lg transition-colors"
        >
          Get Started <ArrowRight size={20} />
        </button>
      </div>
    </div>
  )
}
