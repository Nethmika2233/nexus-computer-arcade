import { formatPrice } from '../../utils/format'

const MONTH_LABELS = {
  '01': 'Jan', '02': 'Feb', '03': 'Mar', '04': 'Apr', '05': 'May', '06': 'Jun',
  '07': 'Jul', '08': 'Aug', '09': 'Sep', '10': 'Oct', '11': 'Nov', '12': 'Dec',
}

function formatMonth(key) {
  const [, month] = key.split('-')
  return MONTH_LABELS[month] || key
}

export default function ProfitChart({ report }) {
  if (!report || report.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-400">
        No sales data yet — the chart will fill in as orders come through.
      </div>
    )
  }

  const maxValue = Math.max(...report.map((r) => Math.max(r.revenue, Math.abs(r.profit))), 1)
  const chartHeight = 200

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex items-center gap-4 mb-6 text-xs">
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-blue-600 inline-block" /> Revenue</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-orange-500 inline-block" /> Profit</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-red-500 inline-block" /> Loss</span>
      </div>
      <div className="flex items-end gap-4 overflow-x-auto pb-2" style={{ height: chartHeight + 40 }}>
        {report.map((r) => {
          const revenueHeight = Math.max((r.revenue / maxValue) * chartHeight, 2)
          const profitHeight = Math.max((Math.abs(r.profit) / maxValue) * chartHeight, 2)
          const isLoss = r.profit < 0
          return (
            <div key={r.month} className="flex flex-col items-center gap-2 shrink-0" style={{ width: 64 }}>
              <div className="flex items-end gap-1.5" style={{ height: chartHeight }}>
                <div
                  className="w-5 rounded-t bg-blue-600"
                  style={{ height: revenueHeight }}
                  title={`Revenue: ${formatPrice(r.revenue)}`}
                />
                <div
                  className={`w-5 rounded-t ${isLoss ? 'bg-red-500' : 'bg-orange-500'}`}
                  style={{ height: profitHeight }}
                  title={`${isLoss ? 'Loss' : 'Profit'}: ${formatPrice(r.profit)}`}
                />
              </div>
              <span className="text-xs font-medium text-slate-500">{formatMonth(r.month)}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
