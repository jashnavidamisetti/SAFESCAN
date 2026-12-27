import { useState, useRef, useEffect } from 'react'
import { ShieldCheck, Sun, Moon, ChevronDown, PhoneCall } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { LANGUAGES } from '../utils/translations'

function LangFlag({ code }) {
  if (code === 'en') {
    return (
      <svg className="h-3.5 w-5 shrink-0 rounded-[3px] ring-1 ring-slate-200/60 dark:ring-white/15" viewBox="0 0 60 40" aria-hidden="true">
        <rect width="60" height="40" fill="#012169" />
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" strokeWidth="7" />
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="3.5" />
        <path d="M30,0 V40 M0,20 H60" stroke="#fff" strokeWidth="11" />
        <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="6" />
      </svg>
    )
  }
  return (
    <svg className="h-3.5 w-5 shrink-0 rounded-[3px] ring-1 ring-slate-200/60 dark:ring-white/15" viewBox="0 0 60 40" aria-hidden="true">
      <rect width="60" height="13.34" fill="#FF9933" />
      <rect y="13.34" width="60" height="13.33" fill="#FFFFFF" />
      <rect y="26.67" width="60" height="13.33" fill="#138808" />
      <circle cx="30" cy="20" r="4.2" fill="none" stroke="#000080" strokeWidth="1.2" />
      <circle cx="30" cy="20" r="1" fill="#000080" />
    </svg>
  )
}

export default function Navbar({ lang, setLang, darkMode, setDarkMode, t }) {
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef(null)

  const currentLang = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0]

  useEffect(() => {
    function handleOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  return (
    <header className="sticky top-0 z-50">
      {/* Top Alert Ticker Marquee */}
      <div className="marquee-wrapper overflow-hidden bg-[#0F172A] text-white border-b border-slate-800">
        <div className="flex items-center py-2 text-xs sm:text-sm font-medium tracking-wide">
          <div className="marquee-track flex items-center gap-12 whitespace-nowrap">
            <span className="flex items-center gap-2 text-amber-300">
              {t.ticker}
            </span>
            <span className="flex items-center gap-2 text-amber-300" aria-hidden="true">
              {t.ticker}
            </span>
            <span className="flex items-center gap-2 text-amber-300" aria-hidden="true">
              {t.ticker}
            </span>
            <span className="flex items-center gap-2 text-amber-300" aria-hidden="true">
              {t.ticker}
            </span>
          </div>
        </div>
      </div>

      {/* Glass Navbar */}
      <nav className="border-b border-slate-200/80 bg-white/80 backdrop-blur-xl transition-colors duration-300 dark:border-slate-800/80 dark:bg-slate-950/80">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6">
          {/* Logo */}
          <a href="#top" className="flex items-center gap-2.5 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-emerald-500 text-white shadow-lg shadow-blue-500/25 transition-transform duration-200 group-hover:scale-105">
              <ShieldCheck className="h-5 w-5" strokeWidth={2.4} />
            </div>
            <div className="leading-tight">
              <div className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                Safe<span className="bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">Scan</span>
              </div>
              <div className="hidden text-[10px] font-medium text-slate-500 dark:text-slate-400 sm:block">
                {t.tagline}
              </div>
            </div>
          </a>

          {/* Center nav links */}
          <div className="hidden md:flex items-center gap-1 rounded-full border border-slate-200/80 bg-slate-100/70 p-1 dark:border-slate-800 dark:bg-slate-900/70">
            <a
              href="#scanner"
              className="rounded-full px-4 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-white hover:text-blue-600 hover:shadow-sm dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-emerald-400"
            >
              {t.navScanner}
            </a>
            <a
              href="#common-traps"
              className="rounded-full px-4 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-white hover:text-blue-600 hover:shadow-sm dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-emerald-400"
            >
              {t.navTraps}
            </a>
            <a
              href="#history"
              className="rounded-full px-4 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-white hover:text-blue-600 hover:shadow-sm dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-emerald-400"
            >
              {t.navHistory}
            </a>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick 1930 helpline chip */}
            <a
              href="tel:1930"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 transition hover:bg-red-100 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              1930
            </a>

            {/* Language Selector */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label="Select language"
                className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-blue-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600"
              >
                <LangFlag code={currentLang.code} />
                <span className="hidden sm:inline">{currentLang.native}</span>
                <span className="inline sm:hidden">{currentLang.short}</span>
                <ChevronDown
                  className={`h-4 w-4 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`}
                />
              </button>

              <AnimatePresence>
                {open && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-48 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xl shadow-slate-300/50 dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/50"
                  >
                    {LANGUAGES.map((item) => {
                      const active = item.code === lang
                      return (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() => {
                            setLang(item.code)
                            setOpen(false)
                          }}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${
                            active
                              ? 'bg-gradient-to-r from-blue-600 to-emerald-500 text-white shadow-sm'
                              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <LangFlag code={item.code} />
                            <span>{item.native}</span>
                          </span>
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider ${
                              active ? 'text-white/90' : 'text-slate-400'
                            }`}
                          >
                            {item.short}
                          </span>
                        </button>
                      )
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? t.lightMode : t.darkMode}
              title={darkMode ? t.lightMode : t.darkMode}
              className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-amber-300 dark:hover:border-slate-600"
            >
              <motion.div
                key={darkMode ? 'moon' : 'sun'}
                initial={{ rotate: -45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                {darkMode ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
              </motion.div>
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}
