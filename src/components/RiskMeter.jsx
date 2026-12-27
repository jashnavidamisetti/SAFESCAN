import { useEffect, useState } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

export default function RiskMeter({ score = 0, verdict = 'SAFE', t }) {
  const [displayScore, setDisplayScore] = useState(0)

  useEffect(() => {
    let start = 0
    const target = Math.max(0, Math.min(100, score))
    const duration = 850
    const startTime = performance.now()

    let rafId
    function tick(now) {
      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / duration)
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3)
      start = Math.round(eased * target)
      setDisplayScore(start)
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [score])

  const color =
    verdict === 'SCAM' ? '#EF4444' : verdict === 'RISKY' ? '#F59E0B' : '#10B981'

  const trackColor = '#E2E8F0'
  const data = [
    { name: 'Risk', value: displayScore },
    { name: 'Remaining', value: Math.max(0, 100 - displayScore) },
  ]

  return (
    <div className="relative flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 transition dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30">
      <div className="text-xs font-bold uppercase tracking-widest text-slate-400">
        {t.riskScoreLabel}
      </div>

      <div className="relative h-40 w-full max-w-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="78%"
              startAngle={180}
              endAngle={0}
              innerRadius={64}
              outerRadius={84}
              paddingAngle={0}
              dataKey="value"
              stroke="none"
              isAnimationActive={false}
              cornerRadius={10}
            >
              <Cell fill={color} />
              <Cell fill={trackColor} className="dark:opacity-20" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center score readout */}
        <div className="pointer-events-none absolute inset-x-0 bottom-3 flex flex-col items-center">
          <span
            className="text-5xl font-extrabold tabular-nums tracking-tight"
            style={{ color }}
          >
            {displayScore}
          </span>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t.riskOutOf}
          </span>
        </div>
      </div>

      {/* Subtle scale markers */}
      <div className="mt-1 flex w-full max-w-[190px] items-center justify-between text-[11px] font-bold">
        <span className="text-emerald-500">0</span>
        <span className="text-amber-500">50</span>
        <span className="text-red-500">100</span>
      </div>
    </div>
  )
}
