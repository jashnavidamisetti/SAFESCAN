import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Volume2,
  Square,
  EyeOff,
  Languages,
  Highlighter,
  Layers,
} from 'lucide-react'
import RiskMeter from './RiskMeter'
import TrapCards from './TrapCards'
import ActionPlan from './ActionPlan'
import { speakText, stopSpeaking, isSpeechSynthesisSupported } from '../utils/voice'

export default function ResultDashboard({ result, lang, t }) {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [ttsError, setTtsError] = useState('')

  // Stop speaking if result or language changes
  useEffect(() => {
    stopSpeaking()
    setIsSpeaking(false)
    setTtsError('')
    return () => stopSpeaking()
  }, [result, lang])

  if (!result) return null

  const { score, verdict, primaryCategory, trapsFound, highlightedParts, plainSummaryKey } = result

  const verdictMeta =
    verdict === 'SCAM'
      ? {
          label: t.scam,
          line: t.verdictLineScam,
          icon: ShieldAlert,
          bg: 'border-red-200 bg-gradient-to-br from-red-50 to-white dark:border-red-500/30 dark:from-red-950/40 dark:to-slate-900',
          badge: 'bg-red-500 text-white shadow-red-500/30',
          text: 'text-red-600 dark:text-red-400',
        }
      : verdict === 'RISKY'
      ? {
          label: t.risky,
          line: t.verdictLineRisky,
          icon: AlertTriangle,
          bg: 'border-amber-200 bg-gradient-to-br from-amber-50 to-white dark:border-amber-500/30 dark:from-amber-950/40 dark:to-slate-900',
          badge: 'bg-amber-500 text-white shadow-amber-500/30',
          text: 'text-amber-600 dark:text-amber-400',
        }
      : {
          label: t.safe,
          line: t.verdictLineSafe,
          icon: ShieldCheck,
          bg: 'border-emerald-200 bg-gradient-to-br from-emerald-50 to-white dark:border-emerald-500/30 dark:from-emerald-950/40 dark:to-slate-900',
          badge: 'bg-emerald-500 text-white shadow-emerald-500/30',
          text: 'text-emerald-600 dark:text-emerald-400',
        }

  const VerdictIcon = verdictMeta.icon
  const plainSummary = t[plainSummaryKey] || t.summarySafe
  const categoryLabel = t.catNames?.[primaryCategory] || primaryCategory

  function handleToggleSpeak() {
    setTtsError('')
    if (isSpeaking) {
      stopSpeaking()
      setIsSpeaking(false)
      return
    }
    if (!isSpeechSynthesisSupported()) {
      setTtsError(t.ttsNotSupported)
      return
    }

    const spokenMessage = `${verdictMeta.label}. ${t.riskScoreLabel} ${score} ${t.riskOutOf}. ${plainSummary}`
    speakText({
      text: spokenMessage,
      lang,
      rate: 0.9,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => {
        setIsSpeaking(false)
        setTtsError(t.ttsNotSupported)
      },
    })
  }

  return (
    <motion.section
      id="result-dashboard"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="mt-10 space-y-6"
    >
      {/* Subtle instant-translation badge */}
      <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
        <Languages className="h-4 w-4 text-blue-500" />
        <span>{t.rescanHint}</span>
      </div>

      {/* Top Row: 3 Summary Cards */}
      <div className="grid gap-5 md:grid-cols-3">
        {/* Card 1: Animated Risk Meter */}
        <RiskMeter score={score} verdict={verdict} t={t} />

        {/* Card 2: Verdict Big Badge + 1-line summary */}
        <div
          className={`flex flex-col items-center justify-center rounded-3xl border p-6 text-center shadow-xl shadow-slate-200/50 dark:shadow-black/30 ${verdictMeta.bg}`}
        >
          <div className="text-xs font-bold uppercase tracking-widest text-slate-400">
            {t.verdictLabel}
          </div>
          <div
            className={`mt-4 inline-flex items-center gap-2.5 rounded-2xl px-5 py-3 text-lg font-extrabold tracking-wide shadow-lg ${verdictMeta.badge}`}
          >
            <VerdictIcon className="h-6 w-6 shrink-0" />
            <span>{verdictMeta.label}</span>
          </div>
          <p className="mt-4 text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-300">
            {verdictMeta.line}
          </p>
        </div>

        {/* Card 3: Traps Found + Category */}
        <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30">
          <div className="text-xs font-bold uppercase tracking-widest text-slate-400">
            {t.trapsCountLabel}
          </div>
          <div className={`mt-2 text-6xl font-extrabold tabular-nums ${verdictMeta.text}`}>
            {trapsFound.length}
          </div>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-4 py-1.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <Layers className="h-3.5 w-3.5 text-blue-600 dark:text-emerald-400" />
            <span>
              {t.categoryLabel}: {categoryLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Middle Row: Highlighted Text Analysis */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h3 className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
            <Highlighter className="h-5 w-5 text-blue-600 dark:text-emerald-400" />
            {t.highlightedTitle}
          </h3>

          <div className="flex items-center gap-4 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 text-red-600 dark:text-red-400">
              <span className="h-3 w-3 rounded-sm bg-red-200 ring-1 ring-red-400 dark:bg-red-500/40" />
              {t.legendDanger}
            </span>
            <span className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
              <span className="h-3 w-3 rounded-sm bg-amber-200 ring-1 ring-amber-400 dark:bg-amber-500/40" />
              {t.legendWarning}
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-5 text-base leading-8 text-slate-800 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200">
          {highlightedParts.map((part, idx) => {
            if (part.type === 'normal') {
              return <span key={idx}>{part.text}</span>
            }
            const trapName = t.trapNames?.[part.trapKey] || part.trapKey
            const tooltip = `${trapName} (+${part.weight} ${t.trapPointsLabel})`
            return (
              <mark
                key={idx}
                title={tooltip}
                className={part.type === 'danger' ? 'trap-danger cursor-help' : 'trap-warning cursor-help'}
              >
                {part.text}
              </mark>
            )
          })}
        </div>
      </div>

      {/* What are they hiding from you? + Voice Readout */}
      <div className="rounded-3xl border border-blue-200 bg-gradient-to-br from-[#0F172A] via-slate-900 to-blue-950 p-6 text-white shadow-xl shadow-slate-300/60 sm:p-8 dark:border-slate-700 dark:shadow-black/50">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-emerald-400 text-white shadow-lg shadow-blue-500/25">
              <EyeOff className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-extrabold sm:text-2xl">{t.hidingTitle}</h3>
          </div>

          <button
            type="button"
            onClick={handleToggleSpeak}
            className={`inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold shadow-lg transition hover:-translate-y-0.5 active:translate-y-0 ${
              isSpeaking
                ? 'bg-red-500 text-white hover:bg-red-600 shadow-red-500/30'
                : 'bg-gradient-to-r from-blue-500 to-emerald-500 text-white hover:from-blue-400 hover:to-emerald-400 shadow-emerald-500/25'
            }`}
          >
            {isSpeaking ? (
              <>
                <Square className="h-4 w-4 fill-current" />
                {t.stopListening}
              </>
            ) : (
              <>
                <Volume2 className="h-5 w-5" />
                {t.listen}
              </>
            )}
          </button>
        </div>

        <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
          {plainSummary}
        </p>

        {ttsError && (
          <p className="mt-3 text-xs font-medium text-amber-300">{ttsError}</p>
        )}
      </div>

      {/* Action Plan - Mandatory tailored solutions */}
      <ActionPlan result={result} t={t} />

      {/* Trap Breakdown Grid */}
      <TrapCards trapsFound={trapsFound} t={t} />
    </motion.section>
  )
}
