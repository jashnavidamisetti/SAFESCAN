import { motion } from 'framer-motion'
import {
  RefreshCw,
  Timer,
  GraduationCap,
  KeyRound,
  IndianRupee,
  Briefcase,
  AlertTriangle,
} from 'lucide-react'

const TRAP_ICONS = [
  { icon: RefreshCw, color: 'bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400' },
  { icon: Timer, color: 'bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400' },
  { icon: GraduationCap, color: 'bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400' },
  { icon: KeyRound, color: 'bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400' },
  { icon: IndianRupee, color: 'bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400' },
  { icon: Briefcase, color: 'bg-purple-100 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400' },
]

export default function CommonTraps({ t }) {
  const items = t.commonTraps || []

  return (
    <section id="common-traps" className="py-12 sm:py-16">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          {t.commonTrapsTitle}
        </h2>
        <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-400">
          {t.commonTrapsSubtitle}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => {
          const meta = TRAP_ICONS[idx % TRAP_ICONS.length]
          const Icon = meta.icon
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ delay: idx * 0.03, duration: 0.28 }}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/40 transition hover:-translate-y-1 hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30 dark:hover:border-slate-700"
            >
              <div>
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${meta.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <div className="mt-3 rounded-2xl border border-slate-200/80 bg-slate-50 p-3 text-xs italic text-slate-700 dark:border-slate-700/80 dark:bg-slate-950/60 dark:text-slate-300">
                  <span className="not-italic font-bold text-slate-500 dark:text-slate-400">
                    {t.exampleLabel}:{' '}
                  </span>
                  {item.example}
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-xl bg-red-50/80 p-3 text-xs font-medium text-red-800 dark:bg-red-500/10 dark:text-red-300">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                <div>
                  <span className="font-bold">{t.redFlagLabel}: </span>
                  {item.redFlag}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
