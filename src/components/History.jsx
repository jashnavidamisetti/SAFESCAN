import { Clock, Trash2, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function History({ history = [], onSelect, onClear, t }) {
  return (
    <section id="history" className="py-10 sm:py-12">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">
              <Clock className="h-5 w-5 text-blue-600 dark:text-emerald-400" />
              {t.historyTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
              {t.historySubtitle}
            </p>
          </div>

          {history.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-red-500/30 dark:hover:bg-red-500/10 dark:hover:text-red-400"
            >
              <Trash2 className="h-3.5 w-3.5" />
              {t.historyClear}
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-950/40 dark:text-slate-400">
            {t.historyEmpty}
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {history.map((item, idx) => {
              const dotColor =
                item.verdict === 'SCAM'
                  ? 'bg-red-500'
                  : item.verdict === 'RISKY'
                  ? 'bg-amber-500'
                  : 'bg-emerald-500'

              const badgeColor =
                item.verdict === 'SCAM'
                  ? 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-500/15'
                  : item.verdict === 'RISKY'
                  ? 'text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-500/15'
                  : 'text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-500/15'

              const formattedDate = new Date(item.date).toLocaleString(undefined, {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  onClick={() => onSelect(item)}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-left transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-slate-600 dark:hover:bg-slate-800/70"
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <div className="flex items-center gap-2">
                      <span className={`h-2.5 w-2.5 rounded-full ${dotColor}`} />
                      <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${badgeColor}`}>
                        {t.historyScore}: {item.score}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600 dark:group-hover:text-emerald-400" />
                  </div>

                  <p className="mt-3 line-clamp-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                    {item.snippet}
                  </p>

                  <div className="mt-3 text-[11px] font-medium text-slate-400">
                    {formattedDate}
                  </div>
                </motion.button>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
