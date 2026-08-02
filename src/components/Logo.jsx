import { Link } from 'react-router-dom'

export default function Logo({ className = '', dark = false }) {
  return (
    <Link to="/" className={`flex items-center gap-2 group ${className}`}>
      <div className="hex-clip w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shrink-0 group-hover:from-orange-500 group-hover:to-orange-600 transition-colors">
        <span className="font-heading font-bold text-white text-lg">N</span>
      </div>
      <span className={`font-heading font-bold text-lg tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
        Nexus <span className={dark ? 'text-blue-400' : 'text-blue-600'}>Computer Arcade</span>
      </span>
    </Link>
  )
}
