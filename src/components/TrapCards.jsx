import { motion } from 'framer-motion'
import {
  ShieldAlert,
  GraduationCap,
  Briefcase,
  CreditCard,
  Clock,
  Link2,
  CheckCircle2,
} from 'lucide-react'

const CATEGORY_META = {
  PHISHING: {
    icon: ShieldAlert,
    ring: 'border-red-200 bg-red-50/70 dark:border-red-500/30 dark:bg-red-500/10',
    iconBg: 'bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400',
    badge: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300',
  },
  SCHOLARSHIP: {
    icon: GraduationCap,
    ring: 'border-red-200 bg-red-50/70 dark:border-red-500/30 dark:bg-red-500/10',
    iconBg: 'bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400',
    badge: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300',
  },
  JOB: {
    icon: Briefcase,
    ring: 'border-orange-200 bg-orange-50/70 dark:border-orange-500/30 dark:bg-orange-500/10',
    iconBg: 'bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400',
    badge: 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300',
  },
  DARK_PATTERN: {
    icon: CreditCard,
    ring: 'border-amber-200 bg-amber-50/70 dark:border-amber-500/30 dark:bg-amber-500/10',
    iconBg: 'bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400',
    badge: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
  },
  URGENCY: {
    icon: Clock,
    ring: 'border-amber-200 bg-amber-50/70 dark:border-amber-500/30 dark:bg-amber-500/10',
    iconBg: 'bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400',
    badge: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
  },
  LINK_RISK: {
    icon: Link2,
    ring: 'border-rose-200 bg-rose-50/70 dark:border-rose-500/30 dark:bg-rose-500/10',
    iconBg: 'bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400',
    badge: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300',
  },
}

export default function TrapCards({ trapsFound = [], t }) {
  if (!trapsFound.length) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 text-center shadow-xl shadow-slate-200/50 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:shadow-black/30">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-bold text-emerald-900 dark:text-emerald-200">
          {t.noTrapsTitle}
        </h3>
        <p className="mt-1.5 text-sm text-emerald-800/80 dark:text-emerald-200/80 max-w-md mx-auto">
          {t.noTrapsDesc}
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          {t.trapBreakdownTitle}
        </h3>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {trapsFound.length} {t.trapsCountLabel}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {trapsFound.map((trap, idx) => {
          const meta = CATEGORY_META[trap.category] || CATEGORY_META.PHISHING
          const Icon = meta.icon
          const trapName = t.trapNames?.[trap.trapKey] || trap.trapKey
          const whyText = t.why?.[trap.explanationKey] || ''
          const catLabel = t.catNames?.[trap.category] || trap.category

          return (
            <motion.div
              key={`${trap.id}-${idx}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(idx * 0.05, 0.35), duration: 0.35 }}
              className={`group flex flex-col justify-between rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-lg ${meta.ring}`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${meta.iconBg}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${meta.badge}`}>
                    +{trap.weight} {t.trapPointsLabel}
                  </span>
                </div>

                <div className="mt-3 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {catLabel}
                </div>
                <h4 className="mt-0.5 text-base font-bold text-slate-900 dark:text-white">
                  {trapName}
                </h4>

                <div className="mt-3 rounded-xl bg-white/80 px-3 py-2 text-xs border border-slate-200/70 dark:bg-slate-950/60 dark:border-slate-700/70">
                  <span className="font-semibold text-slate-500 dark:text-slate-400">
                    {t.trapMatchedLabel}:{' '}
                  </span>
                  <span className="font-mono font-bold text-slate-900 break-words dark:text-slate-100">
                    “{trap.matchedPhrase}”
                  </span>
                </div>
              </div>

              <div className="mt-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                <span className="font-bold text-slate-900 dark:text-white">
                  {t.trapWhyLabel}:{' '}
                </span>
                {whyText}
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
