import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  PhoneCall,
  Globe,
  MessageCircle,
  ShieldAlert,
  ShieldCheck,
  XCircle,
  CheckCircle2,
  ChevronDown,
  Smartphone,
  CreditCard,
  ExternalLink,
  AlertTriangle,
} from 'lucide-react'

export default function ActionPlan({ result, t }) {
  const [showPaidHelp, setShowPaidHelp] = useState(false)

  const { verdict, score, isSubscriptionTrap } = result
  const isSafe = verdict === 'SAFE'
  const isScam = verdict === 'SCAM'

  const localizedVerdict =
    verdict === 'SCAM' ? t.scam : verdict === 'RISKY' ? t.risky : t.safe

  const rawWaMsg = (isSafe ? t.whatsappSafeMsg : t.whatsappScamMsg)
    .replace('{score}', String(score))
    .replace('{verdict}', localizedVerdict)

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(rawWaMsg)}`

  return (
    <div className="space-y-5">
      {/* Main Verdict Action Card */}
      {isSafe ? (
        <div className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50/60 p-6 shadow-xl shadow-emerald-200/40 sm:p-8 dark:border-emerald-500/30 dark:from-emerald-950/50 dark:to-slate-900 dark:shadow-black/30">
          <div className="flex items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-emerald-950 dark:text-emerald-200">
                {t.actionSafeTitle}
              </h3>
              <p className="mt-1 text-sm text-emerald-800/85 dark:text-emerald-200/80">
                {t.verdictLineSafe}
              </p>
            </div>
          </div>

          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {t.checklistSafe.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 rounded-2xl border border-emerald-200/70 bg-white/80 p-4 text-sm font-medium text-slate-800 dark:border-emerald-500/20 dark:bg-slate-950/50 dark:text-slate-200"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                <span>{step}</span>
              </li>
            ))}
          </ul>

          {/* Official Links */}
          <div className="mt-6">
            <div className="mb-2.5 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
              {t.officialLinksTitle}
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://scholarships.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-emerald-700 sm:text-sm"
              >
                <Globe className="h-4 w-4" />
                {t.officialScholarshipLink}
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>
              <a
                href="https://www.mvgrce.ac.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-emerald-300 bg-white px-4 py-2.5 text-xs font-bold text-emerald-800 transition hover:bg-emerald-50 sm:text-sm dark:border-emerald-500/40 dark:bg-slate-900 dark:text-emerald-300 dark:hover:bg-slate-800"
              >
                <Globe className="h-4 w-4" />
                {t.officialCollegeLink}
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-emerald-300 bg-white px-4 py-2.5 text-xs font-bold text-emerald-800 transition hover:bg-emerald-50 sm:text-sm dark:border-emerald-500/40 dark:bg-slate-900 dark:text-emerald-300 dark:hover:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4" />
                {t.shareWhatsApp}
              </a>
            </div>
          </div>
        </div>
      ) : (
        <div
          className={`rounded-3xl border p-6 shadow-xl sm:p-8 dark:shadow-black/30 ${
            isScam
              ? 'border-red-200 bg-gradient-to-br from-red-50 to-rose-50/60 shadow-red-200/40 dark:border-red-500/30 dark:from-red-950/45 dark:to-slate-900'
              : 'border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50/60 shadow-amber-200/40 dark:border-amber-500/30 dark:from-amber-950/40 dark:to-slate-900'
          }`}
        >
          <div className="flex items-start gap-3">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg ${
                isScam
                  ? 'bg-red-500 shadow-red-500/30'
                  : 'bg-amber-500 shadow-amber-500/30'
              }`}
            >
              {isScam ? (
                <ShieldAlert className="h-6 w-6" />
              ) : (
                <AlertTriangle className="h-6 w-6" />
              )}
            </div>
            <div>
              <h3
                className={`text-xl font-extrabold sm:text-2xl ${
                  isScam
                    ? 'text-red-950 dark:text-red-200'
                    : 'text-amber-950 dark:text-amber-200'
                }`}
              >
                {isScam ? t.actionScamTitle : t.actionRiskyTitle}
              </h3>
              <p
                className={`mt-1 text-sm font-medium ${
                  isScam
                    ? 'text-red-800/85 dark:text-red-200/80'
                    : 'text-amber-800/85 dark:text-amber-200/80'
                }`}
              >
                {t.doNotPay}
              </p>
            </div>
          </div>

          {/* 4-point Action Checklist */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {t.checklistScam.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-2xl border border-red-200/70 bg-white/85 p-4 text-sm font-semibold text-slate-900 shadow-sm dark:border-red-500/20 dark:bg-slate-950/60 dark:text-slate-100"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400">
                  <XCircle className="h-4 w-4" />
                </span>
                <span className="pt-0.5">{item}</span>
              </div>
            ))}
          </div>

          {/* Action Buttons Row */}
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="tel:1930"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-red-600 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-red-500/30 transition hover:-translate-y-0.5 hover:bg-red-700"
            >
              <PhoneCall className="h-[18px] w-[18px]" />
              {t.call1930}
            </a>

            <a
              href="https://cybercrime.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0F172A] px-5 py-3 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <Globe className="h-[18px] w-[18px]" />
              {t.reportCyber}
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-emerald-500/25 transition hover:-translate-y-0.5 hover:bg-emerald-700"
            >
              <MessageCircle className="h-[18px] w-[18px]" />
              {t.shareWhatsApp}
            </a>
          </div>

          {/* Expandable "I already paid / clicked - Help me" */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-red-200 bg-white/90 dark:border-red-500/30 dark:bg-slate-950/60">
            <button
              type="button"
              onClick={() => setShowPaidHelp((v) => !v)}
              className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-extrabold text-red-700 transition hover:bg-red-50/70 dark:text-red-300 dark:hover:bg-red-500/10"
            >
              <span>{t.alreadyPaidToggle}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 transition-transform ${showPaidHelp ? 'rotate-180' : ''}`}
              />
            </button>

            <AnimatePresence initial={false}>
              {showPaidHelp && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden border-t border-red-100 dark:border-red-500/20"
                >
                  <ol className="space-y-3 p-5 text-sm text-slate-800 dark:text-slate-200">
                    {t.alreadyPaidSteps.map((step, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-600 text-xs font-extrabold text-white">
                          {i + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Subscription / UPI Autopay Cancel Guide (Mandatory when Dark Pattern found) */}
      {isSubscriptionTrap && (
        <div className="rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50/90 to-indigo-50/60 p-6 shadow-xl shadow-slate-200/50 sm:p-8 dark:border-blue-500/30 dark:from-blue-950/40 dark:to-slate-900 dark:shadow-black/30">
          <h3 className="mb-5 flex items-center gap-2.5 text-xl font-extrabold text-slate-900 dark:text-white">
            <CreditCard className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            {t.subTrapTitle}
          </h3>

          <div className="grid gap-4 md:grid-cols-2">
            {/* Play Store */}
            <div className="rounded-2xl border border-blue-200/70 bg-white/90 p-5 dark:border-slate-700 dark:bg-slate-950/70">
              <h4 className="mb-3 flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                <Smartphone className="h-[18px] w-[18px] text-emerald-600 dark:text-emerald-400" />
                {t.playStoreTitle}
              </h4>
              <ol className="space-y-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                {t.playStoreSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[11px] font-bold text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* UPI Autopay */}
            <div className="rounded-2xl border border-blue-200/70 bg-white/90 p-5 dark:border-slate-700 dark:bg-slate-950/70">
              <h4 className="mb-3 flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                <CreditCard className="h-[18px] w-[18px] text-blue-600 dark:text-blue-400" />
                {t.upiAutopayTitle}
              </h4>
              <ol className="space-y-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                {t.upiAutopaySteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[11px] font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
