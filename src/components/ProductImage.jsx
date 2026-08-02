import { useState } from 'react'

function getVariant(id = '') {
  if (id.startsWith('gpc') || id.startsWith('custom-')) return 'gaming-tower'
  if (id.startsWith('ref')) return 'office-tower'
  if (id.startsWith('lap')) return 'laptop'
  if (id === 'part-01') return 'gpu'
  if (id === 'part-02') return 'ram'
  if (id === 'part-03') return 'ssd'
  if (id === 'part-04') return 'case'
  if (id === 'part-05') return 'psu'
  if (id === 'part-06') return 'keyboard'
  if (id.startsWith('contract-')) return 'service'
  return 'gaming-tower'
}

const DEFS = (
  <defs>
    <linearGradient id="pi-navy" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#1e293b" />
      <stop offset="100%" stopColor="#0f172a" />
    </linearGradient>
    <linearGradient id="pi-blue" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#3b82f6" />
      <stop offset="100%" stopColor="#1d4ed8" />
    </linearGradient>
    <linearGradient id="pi-orange" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#fb923c" />
      <stop offset="100%" stopColor="#ea580c" />
    </linearGradient>
    <linearGradient id="pi-slate" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#e2e8f0" />
      <stop offset="100%" stopColor="#94a3b8" />
    </linearGradient>
    <radialGradient id="pi-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#fb923c" stopOpacity="0.9" />
      <stop offset="100%" stopColor="#fb923c" stopOpacity="0" />
    </radialGradient>
  </defs>
)

function Backdrop() {
  return (
    <>
      <rect x="0" y="0" width="200" height="200" fill="#f1f5f9" />
      {Array.from({ length: 6 }).map((_, row) =>
        Array.from({ length: 6 }).map((_, col) => (
          <circle key={`${row}-${col}`} cx={20 + col * 32} cy={20 + row * 32} r="1.4" fill="#cbd5e1" />
        )),
      )}
    </>
  )
}

function GamingTower() {
  return (
    <>
      <ellipse cx="100" cy="176" rx="46" ry="7" fill="#0f172a" opacity="0.12" />
      <rect x="62" y="40" width="76" height="128" rx="10" fill="url(#pi-navy)" stroke="#020617" strokeWidth="2" />
      <rect x="70" y="50" width="34" height="108" rx="4" fill="#1e3a8a" opacity="0.55" />
      <circle cx="87" cy="76" r="13" fill="none" stroke="#93c5fd" strokeWidth="2" />
      <circle cx="87" cy="76" r="13" fill="url(#pi-glow)" />
      <circle cx="87" cy="112" r="13" fill="none" stroke="#93c5fd" strokeWidth="2" />
      <circle cx="87" cy="112" r="13" fill="url(#pi-glow)" />
      <rect x="112" y="50" width="4" height="108" fill="url(#pi-orange)" />
      <rect x="118" y="48" width="14" height="10" rx="2" fill="#334155" />
      <rect x="118" y="62" width="14" height="4" rx="1" fill="#f97316" />
      <rect x="118" y="70" width="14" height="4" rx="1" fill="#3b82f6" />
    </>
  )
}

function OfficeTower() {
  return (
    <>
      <ellipse cx="100" cy="176" rx="50" ry="7" fill="#0f172a" opacity="0.1" />
      <rect x="122" y="52" width="46" height="110" rx="6" fill="url(#pi-slate)" stroke="#64748b" strokeWidth="1.5" />
      <rect x="128" y="60" width="34" height="6" rx="2" fill="#475569" />
      <circle cx="145" cy="150" r="7" fill="#475569" />
      <rect x="34" y="66" width="80" height="96" rx="6" fill="url(#pi-slate)" stroke="#64748b" strokeWidth="1.5" />
      <rect x="42" y="74" width="64" height="4" rx="2" fill="#94a3b8" />
      <rect x="42" y="82" width="64" height="4" rx="2" fill="#94a3b8" />
      <circle cx="94" cy="146" r="4" fill="#2563eb" />
      <rect x="34" y="150" width="80" height="12" rx="3" fill="#e2e8f0" stroke="#94a3b8" />
    </>
  )
}

function Laptop() {
  return (
    <>
      <path d="M40 150 L160 150 L172 172 L28 172 Z" fill="#334155" />
      <rect x="46" y="148" width="108" height="4" fill="#1e293b" />
      <rect x="56" y="46" width="88" height="104" rx="6" fill="url(#pi-navy)" stroke="#020617" strokeWidth="2" />
      <rect x="63" y="53" width="74" height="90" rx="2" fill="url(#pi-blue)" opacity="0.85" />
      <rect x="63" y="53" width="74" height="90" rx="2" fill="url(#pi-glow)" opacity="0.5" />
      <rect x="72" y="66" width="56" height="6" rx="2" fill="#ffffff" opacity="0.6" />
      <rect x="72" y="80" width="40" height="6" rx="2" fill="#ffffff" opacity="0.4" />
    </>
  )
}

function GPU() {
  return (
    <>
      <rect x="30" y="70" width="140" height="60" rx="8" fill="url(#pi-navy)" stroke="#020617" strokeWidth="2" />
      <circle cx="65" cy="100" r="20" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
      <circle cx="65" cy="100" r="6" fill="#3b82f6" />
      <circle cx="120" cy="100" r="20" fill="#1e293b" stroke="#f97316" strokeWidth="2" />
      <circle cx="120" cy="100" r="6" fill="#f97316" />
      <rect x="150" y="80" width="16" height="8" fill="#f97316" />
      <rect x="150" y="94" width="16" height="8" fill="#f97316" />
      <rect x="20" y="130" width="30" height="10" fill="#334155" />
      <rect x="24" y="140" width="6" height="10" fill="#cbd5e1" />
      <rect x="34" y="140" width="6" height="10" fill="#cbd5e1" />
    </>
  )
}

function RAM() {
  return (
    <>
      <rect x="80" y="30" width="40" height="120" rx="4" fill="url(#pi-navy)" stroke="#020617" strokeWidth="2" />
      <rect x="86" y="38" width="28" height="14" rx="2" fill="#f97316" />
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={i} x1="86" y1={60 + i * 8} x2="114" y2={60 + i * 8} stroke="#3b82f6" strokeWidth="2" opacity="0.6" />
      ))}
      <rect x="84" y="146" width="32" height="14" fill="#cbd5e1" />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={86 + i * 3.6} y="146" width="2" height="14" fill="#94a3b8" />
      ))}
    </>
  )
}

function SSD() {
  return (
    <>
      <rect x="30" y="86" width="140" height="28" rx="4" fill="url(#pi-navy)" stroke="#020617" strokeWidth="2" />
      <rect x="38" y="92" width="50" height="16" rx="2" fill="#1d4ed8" opacity="0.7" />
      <rect x="96" y="92" width="14" height="16" rx="2" fill="#334155" />
      <rect x="114" y="92" width="14" height="16" rx="2" fill="#334155" />
      <rect x="132" y="92" width="14" height="16" rx="2" fill="#334155" />
      <rect x="30" y="110" width="26" height="4" fill="#cbd5e1" />
    </>
  )
}

function CaseFrame() {
  return (
    <>
      <rect x="50" y="30" width="100" height="140" rx="8" fill="url(#pi-navy)" stroke="#020617" strokeWidth="2" />
      <rect x="60" y="42" width="80" height="90" rx="4" fill="#0b1220" />
      {Array.from({ length: 5 }).map((_, row) =>
        Array.from({ length: 8 }).map((_, col) => (
          <circle key={`${row}-${col}`} cx={66 + col * 10} cy={50 + row * 16} r="2.2" fill="#1e3a8a" opacity="0.7" />
        )),
      )}
      <rect x="60" y="140" width="80" height="6" rx="2" fill="#f97316" />
      <circle cx="66" cy="155" r="5" fill="#334155" />
      <rect x="80" y="152" width="40" height="6" rx="2" fill="#475569" />
    </>
  )
}

function PSU() {
  return (
    <>
      <rect x="40" y="70" width="120" height="60" rx="6" fill="url(#pi-navy)" stroke="#020617" strokeWidth="2" />
      <circle cx="75" cy="100" r="22" fill="#0b1220" stroke="#3b82f6" strokeWidth="2" />
      <circle cx="75" cy="100" r="22" fill="url(#pi-glow)" opacity="0.4" />
      <rect x="115" y="82" width="34" height="36" rx="3" fill="#1e293b" />
      {Array.from({ length: 3 }).map((_, row) =>
        Array.from({ length: 4 }).map((_, col) => (
          <circle key={`${row}-${col}`} cx={122 + col * 8} cy={90 + row * 10} r="1.6" fill="#f97316" />
        )),
      )}
    </>
  )
}

function Keyboard() {
  return (
    <>
      <rect x="24" y="76" width="152" height="60" rx="8" fill="url(#pi-navy)" stroke="#020617" strokeWidth="2" />
      {Array.from({ length: 5 }).map((_, row) =>
        Array.from({ length: 11 }).map((_, col) => (
          <rect
            key={`${row}-${col}`}
            x={32 + col * 12.8}
            y={84 + row * 9.5}
            width="10.5"
            height="7.5"
            rx="1.5"
            fill={(row + col) % 5 === 0 ? '#f97316' : '#334155'}
          />
        )),
      )}
      <rect x="24" y="132" width="152" height="6" rx="3" fill="url(#pi-blue)" opacity="0.8" />
    </>
  )
}

function Service() {
  return (
    <>
      <path d="M100 34 L156 54 L156 100 C156 134 132 156 100 168 C68 156 44 134 44 100 L44 54 Z" fill="url(#pi-navy)" stroke="#020617" strokeWidth="2" />
      <path d="M100 46 L146 62 L146 100 C146 126 126 144 100 154 C74 144 54 126 54 100 L54 62 Z" fill="#1e3a8a" opacity="0.5" />
      <path d="M78 100 L94 116 L124 82" fill="none" stroke="#f97316" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  )
}

const RENDERERS = {
  'gaming-tower': GamingTower,
  'office-tower': OfficeTower,
  laptop: Laptop,
  gpu: GPU,
  ram: RAM,
  ssd: SSD,
  case: CaseFrame,
  psu: PSU,
  keyboard: Keyboard,
  service: Service,
}

export default function ProductImage({ id, name, imageUrl, size = 'md', className = '' }) {
  const [photoFailed, setPhotoFailed] = useState(false)
  const photoUrl = imageUrl
  const dims = size === 'lg' ? 'w-full aspect-square' : 'w-16 h-16'

  if (photoUrl && !photoFailed) {
    return (
      <div className={`relative overflow-hidden rounded-lg ${dims} ${className}`}>
        <img
          src={photoUrl}
          alt={name || 'Product photo'}
          loading="lazy"
          onError={() => setPhotoFailed(true)}
          className="w-full h-full object-cover"
        />
      </div>
    )
  }

  const variant = getVariant(id)
  const Renderer = RENDERERS[variant] || GamingTower

  return (
    <div className={`relative overflow-hidden rounded-lg ${dims} ${className}`}>
      <svg viewBox="0 0 200 200" className="w-full h-full">
        {DEFS}
        <Backdrop />
        <Renderer />
      </svg>
    </div>
  )
}
