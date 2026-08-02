import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, Cpu, MonitorCog, MemoryStick, HardDrive, Box, ArrowRight } from 'lucide-react'
import { apiFetch } from '../utils/api'
import PageHero from '../components/PageHero'
import { formatPrice } from '../utils/format'
import { useCart } from '../context/CartContext'

const BUILD_STEPS = ['cpu', 'gpu', 'ram', 'storage', 'case']

const STEP_LABELS = {
  cpu: 'Processor (CPU)',
  gpu: 'Graphics Card (GPU)',
  ram: 'Memory (RAM)',
  storage: 'Storage',
  case: 'Case',
}

const STEP_ICONS = {
  cpu: Cpu,
  gpu: MonitorCog,
  ram: MemoryStick,
  storage: HardDrive,
  case: Box,
}

export default function CustomBuild() {
  const { addItem, openCart } = useCart()
  const [options, setOptions] = useState(null)
  const [baseBuildFee, setBaseBuildFee] = useState(0)
  const [selection, setSelection] = useState(null)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    apiFetch('/api/build-options').then(({ options, baseBuildFee }) => {
      setOptions(options)
      setBaseBuildFee(baseBuildFee)
      const initial = {}
      BUILD_STEPS.forEach((step) => {
        initial[step] = options[step][0].id
      })
      setSelection(initial)
    })
  }, [])

  const chosen = useMemo(() => {
    if (!options || !selection) return {}
    const result = {}
    BUILD_STEPS.forEach((step) => {
      result[step] = options[step].find((opt) => opt.id === selection[step])
    })
    return result
  }, [options, selection])

  const total = useMemo(() => {
    return baseBuildFee + BUILD_STEPS.reduce((sum, step) => sum + (chosen[step]?.price || 0), 0)
  }, [chosen, baseBuildFee])

  function selectOption(step, id) {
    setSelection((prev) => ({ ...prev, [step]: id }))
    setAdded(false)
  }

  function handleAddToCart() {
    const buildName = `Custom Build (${chosen.cpu.name.split(' ').slice(-1)} / ${chosen.gpu.name.split(' ')[0]} ${chosen.gpu.name.split(' ')[1] || ''})`
    const meta = BUILD_STEPS.map((step) => chosen[step].name).join(' + ')
    const id = `custom-${BUILD_STEPS.map((s) => chosen[s].id).join('-')}`
    addItem({ id, name: buildName.trim(), price: total, category: 'gaming-pc', meta }, 1)
    setAdded(true)
    setTimeout(() => openCart(), 400)
  }

  if (!options || !selection) {
    return (
      <div>
        <PageHero
          eyebrow="Custom Build Configurator"
          title="Design your own PC"
          subtitle="Pick your parts, watch the price update live, then add the whole build straight to your cart."
        />
        <div className="max-w-7xl mx-auto px-4 py-24 text-center text-slate-400">Loading build options...</div>
      </div>
    )
  }

  return (
    <div>
      <PageHero
        eyebrow="Custom Build Configurator"
        title="Design your own PC"
        subtitle="Pick your parts, watch the price update live, then add the whole build straight to your cart."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          {BUILD_STEPS.map((step) => {
            const Icon = STEP_ICONS[step]
            return (
              <div key={step}>
                <div className="flex items-center gap-2 mb-3">
                  <div className="hex-clip w-8 h-8 bg-slate-900 flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-orange-400" />
                  </div>
                  <h2 className="font-heading font-semibold text-slate-900">{STEP_LABELS[step]}</h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {options[step].map((option) => {
                    const isSelected = selection[step] === option.id
                    return (
                      <button
                        key={option.id}
                        onClick={() => selectOption(step, option.id)}
                        className={`text-left p-4 rounded-lg border transition-all ${
                          isSelected
                            ? 'border-blue-600 bg-blue-50 ring-1 ring-blue-600'
                            : 'border-slate-200 bg-white hover:border-blue-300'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-medium text-slate-900">{option.name}</p>
                            <span className="text-[11px] uppercase tracking-wide text-slate-400">{option.tier}</span>
                          </div>
                          {isSelected && <CheckCircle2 size={18} className="text-blue-600 shrink-0" />}
                        </div>
                        <p className="font-mono text-sm text-slate-700 mt-2">
                          {option.price === 0 ? 'Included' : `+${formatPrice(option.price)}`}
                        </p>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="font-heading font-semibold text-lg text-slate-900 mb-4">Build Summary</h2>
            <ul className="space-y-2 text-sm mb-4">
              {BUILD_STEPS.map((step) => (
                <li key={step} className="flex justify-between gap-2">
                  <span className="text-slate-500">{STEP_LABELS[step]}</span>
                  <span className="font-mono text-slate-900 text-right">{chosen[step]?.name}</span>
                </li>
              ))}
              <li className="flex justify-between gap-2 pt-2 border-t border-slate-100">
                <span className="text-slate-500">Motherboard, PSU, Cooling & Assembly</span>
                <span className="font-mono text-slate-900">{formatPrice(baseBuildFee)}</span>
              </li>
            </ul>
            <div className="flex justify-between items-center border-t border-slate-200 pt-4 mb-5">
              <span className="font-heading font-semibold text-slate-900">Total</span>
              <span className="font-mono font-bold text-2xl text-slate-900">{formatPrice(total)}</span>
            </div>
            <button
              onClick={handleAddToCart}
              className="w-full py-3 rounded-md bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-colors flex items-center justify-center gap-2"
            >
              Add Build to Cart <ArrowRight size={18} />
            </button>
            {added && (
              <p className="mt-3 flex items-center justify-center gap-2 text-green-600 text-sm font-medium">
                <CheckCircle2 size={16} /> Build added to cart
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
