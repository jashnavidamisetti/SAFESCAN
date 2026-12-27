import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  ShieldCheck,
  ClipboardCheck,
  Cpu,
  MessageSquareHeart,
  PhoneCall,
  Lock,
} from 'lucide-react'
import Navbar from './components/Navbar'
import Scanner from './components/Scanner'
import ResultDashboard from './components/ResultDashboard'
import CommonTraps from './components/CommonTraps'
import History from './components/History'
import { analyzeText } from './utils/detector'
import { translations } from './utils/translations'

const STORAGE_LANG_KEY = 'safescan_lang'
const STORAGE_THEME_KEY = 'safescan_theme'
const STORAGE_HISTORY_KEY = 'safescan_history'

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY)
      return saved && translations[saved] ? saved : 'en'
    } catch {
      return 'en'
    }
  })

  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_THEME_KEY) === 'dark'
    } catch {
      return false
    }
  })

  const [text, setText] = useState('')
  const [result, setResult] = useState(null)
  const [isScanning, setIsScanning] = useState(false)
  const [scanStepIndex, setScanStepIndex] = useState(0)

  const [history, setHistory] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_HISTORY_KEY)
      const parsed = raw ? JSON.parse(raw) : []
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  })

  const scanTimerRef = useRef(null)
  const stepIntervalRef = useRef(null)

  const t = translations[lang] || translations.en

  // Persist language
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang)
    } catch {
      // ignore
    }
    document.documentElement.lang = lang
  }, [lang])

  // Apply and persist dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, darkMode ? 'dark' : 'light')
    } catch {
      // ignore
    }
  }, [darkMode])

  // Persist history
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(history))
    } catch {
      // ignore
    }
  }, [history])

  useEffect(() => {
    return () => {
      if (scanTimerRef.current) clearTimeout(scanTimerRef.current)
      if (stepIntervalRef.current) clearInterval(stepIntervalRef.current)
    }
  }, [])

  function handleScan(inputText) {
    if (scanTimerRef.current) clearTimeout(scanTimerRef.current)
    if (stepIntervalRef.current) clearInterval(stepIntervalRef.current)

    setIsScanning(true)
    setScanStepIndex(0)

    let step = 0
    stepIntervalRef.current = setInterval(() => {
      step = (step + 1) % 4
      setScanStepIndex(step)
    }, 450)

    scanTimerRef.current = setTimeout(() => {
      clearInterval(stepIntervalRef.current)
      const analysis = analyzeText(inputText)
      setResult(analysis)
      setIsScanning(false)

      // Save last 6 scans
      const snippet =
        inputText.trim().length > 50
          ? `${inputText.trim().slice(0, 50)}...`
          : inputText.trim()

      const entry = {
        id: `${Date.now()}`,
        date: new Date().toISOString(),
        score: analysis.score,
        verdict: analysis.verdict,
        snippet,
        rawText: inputText,
      }

      setHistory((prev) => [entry, ...prev].slice(0, 6))

      // Smooth scroll to result dashboard
      setTimeout(() => {
        document.getElementById('result-dashboard')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }, 100)
    }, 1800)
  }

  function handleHistorySelect(item) {
    setText(item.rawText)
    const analysis = analyzeText(item.rawText)
    setResult(analysis)
    setTimeout(() => {
      document.getElementById('result-dashboard')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 80)
  }

  function handleClearHistory() {
    setHistory([])
  }

  const howSteps = [
    {
      icon: ClipboardCheck,
      title: t.howStep1Title,
      desc: t.howStep1Desc,
      color: 'from-blue-600 to-blue-400',
    },
    {
      icon: Cpu,
      title: t.howStep2Title,
      desc: t.howStep2Desc,
      color: 'from-indigo-600 to-blue-500',
    },
    {
      icon: MessageSquareHeart,
      title: t.howStep3Title,
      desc: t.howStep3Desc,
      color: 'from-emerald-600 to-teal-400',
    },
  ]

  return (
    <div id="top" className="min-h-screen bg-[#F8FAFC] transition-colors duration-300 dark:bg-[#070B14]">
      <Navbar
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        t={t}
      />

      {/* Hero backdrop */}
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60 [mask-image:radial-gradient(ellipse_at_top,white,transparent_75%)]" />
        <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[700px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500/20 via-emerald-400/20 to-blue-500/15 blur-3xl dark:from-blue-600/20 dark:via-emerald-500/15" />

        <main className="relative mx-auto max-w-[1200px] px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
          {/* Hero Section */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mx-auto mb-8 max-w-3xl text-center sm:mb-10"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-4 py-1.5 text-xs font-bold text-blue-700 shadow-sm backdrop-blur dark:border-blue-500/30 dark:bg-slate-900/90 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span>{t.heroBadge}</span>
            </div>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              {t.heroTitle1}{' '}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500 bg-clip-text text-transparent">
                {t.heroTitle2}
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              {t.heroSubtitle}
            </p>
          </motion.section>

          {/* Scanner Input */}
          <Scanner
            text={text}
            setText={setText}
            lang={lang}
            t={t}
            onScan={handleScan}
            isScanning={isScanning}
            scanStepIndex={scanStepIndex}
          />

          {/* Result Dashboard */}
          <ResultDashboard result={result} lang={lang} t={t} />

          {/* How It Works */}
          <section className="mt-16 sm:mt-20">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {t.howTitle}
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-400">
                {t.howSubtitle}
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {howSteps.map((step, idx) => {
                const Icon = step.icon
                return (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ delay: idx * 0.05, duration: 0.28 }}
                    className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-xl shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30"
                  >
                    <div
                      className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${step.color} text-white shadow-lg`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {step.desc}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </section>

          {/* History */}
          <div className="mt-8">
            <History
              history={history}
              onSelect={handleHistorySelect}
              onClear={handleClearHistory}
              t={t}
            />
          </div>

          {/* Common Traps */}
          <CommonTraps t={t} />
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
          <div>
            <div className="flex items-center justify-center gap-2 text-sm font-bold text-slate-900 sm:justify-start dark:text-white">
              <ShieldCheck className="h-[18px] w-[18px] text-emerald-500" />
              <span>{t.footerText}</span>
            </div>
            <p className="mt-1 flex items-center justify-center gap-1.5 text-xs text-slate-500 sm:justify-start dark:text-slate-400">
              <Lock className="h-3 w-3" />
              {t.footerNote}
            </p>
          </div>

          <a
            href="tel:1930"
            className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-red-50 px-4 py-2 text-xs font-extrabold text-red-600 ring-1 ring-red-200 transition hover:bg-red-100 dark:bg-red-500/10 dark:text-red-400 dark:ring-red-500/30"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            {t.call1930}
          </a>
        </div>
      </footer>
    </div>
  )
}
