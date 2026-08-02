export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <section className="relative bg-slate-900 circuit-bg overflow-hidden">
      <div className="absolute -right-16 -top-16 w-64 h-64 hex-clip bg-blue-600/20" />
      <div className="absolute -left-10 bottom-0 w-40 h-40 hex-clip bg-orange-500/10" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
        {eyebrow && (
          <p className="font-mono text-xs tracking-widest uppercase text-orange-400 mb-3">{eyebrow}</p>
        )}
        <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white">{title}</h1>
        {subtitle && <p className="mt-4 text-slate-300 max-w-2xl mx-auto text-base sm:text-lg">{subtitle}</p>}
      </div>
    </section>
  )
}
