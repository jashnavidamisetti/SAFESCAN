import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileText,
  Mic,
  MicOff,
  Upload,
  ClipboardPaste,
  Trash2,
  ScanSearch,
  Sparkles,
  Check,
  AlertCircle,
  X,
  Image as ImageIcon,
} from 'lucide-react'
import { DEMO_EXAMPLES, getDemoOcrText } from '../utils/demoData'
import {
  isSpeechRecognitionSupported,
  startSpeechRecognition,
  SPEECH_LANG_MAP,
} from '../utils/voice'

export default function Scanner({
  text,
  setText,
  lang,
  t,
  onScan,
  isScanning,
  scanStepIndex,
}) {
  const [activeTab, setActiveTab] = useState('paste')
  const [copiedMsg, setCopiedMsg] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  // Voice state
  const [isListening, setIsListening] = useState(false)
  const [interimText, setInterimText] = useState('')
  const [voiceError, setVoiceError] = useState('')
  const recognitionRef = useRef(null)

  // Upload / OCR state
  const [isDragging, setIsDragging] = useState(false)
  const [previewUrl, setPreviewUrl] = useState('')
  const [uploadedName, setUploadedName] = useState('')
  const [isOcrRunning, setIsOcrRunning] = useState(false)
  const [ocrDone, setOcrDone] = useState(false)
  const fileInputRef = useRef(null)
  const ocrTimerRef = useRef(null)

  const scanSteps = [
    t.scanningStep1,
    t.scanningStep2,
    t.scanningStep3,
    t.scanningStep4,
  ]

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop()
        } catch {
          // ignore
        }
      }
      if (previewUrl) URL.revokeObjectURL(previewUrl)
      if (ocrTimerRef.current) clearTimeout(ocrTimerRef.current)
    }
  }, [previewUrl])

  // Stop listening when language changes so next start uses new lang
  useEffect(() => {
    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch {
        // ignore
      }
      setIsListening(false)
      setInterimText('')
    }
  }, [lang])

  async function handlePasteClipboard() {
    setErrorMsg('')
    try {
      const clipText = await navigator.clipboard.readText()
      if (clipText) {
        setText(clipText)
        setCopiedMsg(t.pastedOk)
        setTimeout(() => setCopiedMsg(''), 1800)
      }
    } catch {
      setErrorMsg(t.clipboardError)
    }
  }

  function handleClear() {
    setText('')
    setErrorMsg('')
    setInterimText('')
  }

  function toggleVoice() {
    setVoiceError('')
    setErrorMsg('')

    if (isListening) {
      try {
        recognitionRef.current?.stop()
      } catch {
        // ignore
      }
      setIsListening(false)
      setInterimText('')
      return
    }

    if (!isSpeechRecognitionSupported()) {
      setVoiceError(t.voiceNotSupported)
      return
    }

    const rec = startSpeechRecognition({
      lang,
      onStart: () => {
        setIsListening(true)
        setInterimText('')
      },
      onResult: ({ finalTranscript, interimTranscript }) => {
        if (finalTranscript) {
          setText((prev) => (prev ? `${prev.trim()} ${finalTranscript}` : finalTranscript))
        }
        setInterimText(interimTranscript)
      },
      onError: (code) => {
        setIsListening(false)
        setInterimText('')
        if (code === 'not-supported') {
          setVoiceError(t.voiceNotSupported)
        } else if (code === 'not-allowed' || code === 'service-not-allowed') {
          setVoiceError(t.voicePermError)
        } else if (code !== 'no-speech' && code !== 'aborted') {
          setVoiceError(t.voiceNotSupported)
        }
      },
      onEnd: () => {
        setIsListening(false)
        setInterimText('')
      },
    })
    recognitionRef.current = rec
  }

  function processUploadedFile(file) {
    if (!file || !file.type.startsWith('image/')) return
    setErrorMsg('')
    setOcrDone(false)

    if (previewUrl) URL.revokeObjectURL(previewUrl)
    const objectUrl = URL.createObjectURL(file)
    setPreviewUrl(objectUrl)
    setUploadedName(file.name)
    setIsOcrRunning(true)

    if (ocrTimerRef.current) clearTimeout(ocrTimerRef.current)
    ocrTimerRef.current = setTimeout(() => {
      const extracted = getDemoOcrText(file.name)
      setText(extracted)
      setIsOcrRunning(false)
      setOcrDone(true)
    }, 2000)
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0]
    processUploadedFile(file)
  }

  function handleDrop(e) {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    processUploadedFile(file)
  }

  function removeUploadedImage() {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl('')
    setUploadedName('')
    setIsOcrRunning(false)
    setOcrDone(false)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  function handleDemoClick(demo) {
    setErrorMsg('')
    setVoiceError('')
    setText(demo.text)
    if (activeTab !== 'paste') {
      setActiveTab('paste')
    }
  }

  function handleScanClick() {
    if (!text.trim()) {
      setErrorMsg(t.emptyError)
      return
    }
    setErrorMsg('')
    if (isListening) {
      try {
        recognitionRef.current?.stop()
      } catch {
        // ignore
      }
      setIsListening(false)
    }
    onScan(text)
  }

  const tabs = [
    { id: 'paste', label: t.tabPaste, icon: FileText },
    { id: 'voice', label: t.tabVoice, icon: Mic },
    { id: 'upload', label: t.tabUpload, icon: Upload },
  ]

  return (
    <section id="scanner" className="relative z-10">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/50 sm:p-8 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40">
        {/* Tabs */}
        <div className="mb-6 grid grid-cols-3 gap-1.5 rounded-2xl border border-slate-200 bg-slate-100/80 p-1.5 dark:border-slate-800 dark:bg-slate-950/70">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id)
                  setErrorMsg('')
                }}
                className={`relative flex items-center justify-center gap-2 rounded-xl px-2 py-2.5 text-xs font-bold transition sm:px-4 sm:text-sm ${
                  active
                    ? 'text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="scannerActiveTab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0F172A] to-blue-700 shadow-md dark:from-blue-600 dark:to-emerald-600"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4 shrink-0" />
                <span className="relative z-10 truncate">{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Tab Contents */}
        <AnimatePresence mode="wait">
          {activeTab === 'voice' && (
            <motion.div
              key="voice-tab"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mb-5 flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white px-4 py-8 text-center dark:border-slate-800 dark:from-slate-950/80 dark:to-slate-900"
            >
              <div className="mb-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-bold text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300">
                {t.voiceLangLabel}: {SPEECH_LANG_MAP[lang] || 'en-IN'}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {t.voiceTitle}
              </h3>
              <p className="mt-1 max-w-md text-xs text-slate-500 sm:text-sm dark:text-slate-400">
                {t.voiceSubtitle}
              </p>

              {/* Big pulsing mic button */}
              <div className="relative my-7 flex items-center justify-center">
                {isListening && (
                  <>
                    <span className="absolute h-24 w-24 rounded-full bg-red-500/30 animate-pulse-ring" />
                    <span
                      className="absolute h-24 w-24 rounded-full bg-red-500/20 animate-pulse-ring"
                      style={{ animationDelay: '0.6s' }}
                    />
                  </>
                )}
                <button
                  type="button"
                  onClick={toggleVoice}
                  aria-label={isListening ? t.voiceListening : t.voiceStart}
                  className={`relative z-10 flex h-20 w-20 items-center justify-center rounded-full text-white shadow-xl transition-transform hover:scale-105 active:scale-95 ${
                    isListening
                      ? 'bg-gradient-to-br from-red-500 to-rose-600 shadow-red-500/40'
                      : 'bg-gradient-to-br from-blue-600 to-emerald-500 shadow-blue-500/35'
                  }`}
                >
                  {isListening ? (
                    <MicOff className="h-9 w-9" />
                  ) : (
                    <Mic className="h-9 w-9" />
                  )}
                </button>
              </div>

              <span
                className={`text-sm font-bold ${
                  isListening
                    ? 'text-red-500 animate-pulse'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                {isListening ? t.voiceListening : t.voiceStart}
              </span>

              {interimText && (
                <p className="mt-3 max-w-lg rounded-xl bg-blue-50 px-4 py-2 text-xs italic text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                  “{interimText}...”
                </p>
              )}

              {voiceError && (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{voiceError}</span>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'upload' && (
            <motion.div
              key="upload-tab"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mb-5"
            >
              {!previewUrl ? (
                <div
                  onDragOver={(e) => {
                    e.preventDefault()
                    setIsDragging(true)
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${
                    isDragging
                      ? 'border-blue-500 bg-blue-50/70 dark:bg-blue-500/10'
                      : 'border-slate-300 bg-slate-50/80 hover:border-blue-400 hover:bg-blue-50/40 dark:border-slate-700 dark:bg-slate-950/60 dark:hover:border-slate-500'
                  }`}
                >
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/15 to-emerald-500/15 text-blue-600 dark:text-emerald-400">
                    <ImageIcon className="h-7 w-7" />
                  </div>
                  <p className="text-base font-bold text-slate-800 dark:text-white">
                    {t.uploadTitle}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {t.uploadSubtitle}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      fileInputRef.current?.click()
                    }}
                    className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white shadow transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                  >
                    {t.uploadBrowse}
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 dark:border-slate-700">
                  <img
                    src={previewUrl}
                    alt="Uploaded screenshot preview"
                    className="mx-auto max-h-64 w-full object-contain opacity-90"
                  />

                  {/* Fake OCR Scanning Overlay */}
                  {isOcrRunning && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/55 backdrop-blur-[2px]">
                      <div className="laser-line">
                        <div className="laser-trail" />
                      </div>
                      <div className="relative z-10 rounded-full bg-slate-900/90 px-4 py-2 text-xs font-bold text-emerald-400 shadow-lg ring-1 ring-emerald-500/40">
                        {t.uploadScanning}
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={removeUploadedImage}
                    aria-label={t.uploadRemove}
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/80 text-white backdrop-blur transition hover:bg-red-600"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  <div className="flex items-center justify-between bg-slate-900/95 px-4 py-2.5 text-xs text-slate-200">
                    <span className="truncate font-medium">{uploadedName}</span>
                    {ocrDone && (
                      <span className="inline-flex shrink-0 items-center gap-1 font-bold text-emerald-400">
                        <Check className="h-3.5 w-3.5" />
                        {t.uploadDone}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Textarea (always visible so voice & OCR stream directly into it) */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950/70 dark:focus-within:border-emerald-500 dark:focus-within:ring-emerald-500/10">
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value)
              if (errorMsg) setErrorMsg('')
            }}
            rows={5}
            placeholder={t.placeholder}
            className="w-full resize-none bg-transparent p-4 text-sm leading-relaxed text-slate-900 placeholder-slate-400 focus:outline-none sm:p-5 sm:text-base dark:text-slate-100 dark:placeholder-slate-500"
          />

          {/* Laser Scanning Animation Overlay */}
          <AnimatePresence>
            {isScanning && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950/55 backdrop-blur-[2px]"
              >
                <div className="laser-line">
                  <div className="laser-trail" />
                </div>
                <div className="relative z-10 flex items-center gap-2.5 rounded-2xl border border-emerald-400/40 bg-slate-900/90 px-5 py-3 text-sm font-bold text-white shadow-2xl">
                  <ScanSearch className="h-5 w-5 animate-pulse text-emerald-400" />
                  <span>{scanSteps[scanStepIndex % scanSteps.length]}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom textarea toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 bg-white/70 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900/70">
            <span className="text-xs font-semibold tabular-nums text-slate-500 dark:text-slate-400">
              {text.length} {t.chars}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePasteClipboard}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-emerald-500/50 dark:hover:text-emerald-400"
              >
                {copiedMsg ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <ClipboardPaste className="h-3.5 w-3.5" />
                )}
                {copiedMsg || t.pasteBtn}
              </button>

              {text && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-red-500/30 dark:hover:bg-red-500/10 dark:hover:text-red-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {t.clearBtn}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Inline error */}
        {errorMsg && (
          <div className="mt-3 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* 4 Demo Chips */}
        <div className="mt-5">
          <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Sparkles className="h-3.5 w-3.5 text-blue-500" />
            {t.tryDemo}
          </div>
          <div className="flex flex-wrap gap-2">
            {DEMO_EXAMPLES.map((demo) => {
              const isSelected = text === demo.text
              return (
                <button
                  key={demo.id}
                  type="button"
                  onClick={() => handleDemoClick(demo)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition hover:-translate-y-0.5 active:translate-y-0 sm:text-sm ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-sm dark:border-emerald-500 dark:bg-emerald-500/15 dark:text-emerald-300'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-slate-600'
                  }`}
                >
                  <span>{demo.emoji}</span>
                  <span>{t[demo.labelKey]}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Big SCAN NOW Button */}
        <motion.button
          type="button"
          whileHover={{ scale: isScanning ? 1 : 1.01 }}
          whileTap={{ scale: isScanning ? 1 : 0.985 }}
          disabled={isScanning}
          onClick={handleScanClick}
          className="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-600 to-emerald-500 px-6 py-4 text-base font-extrabold tracking-wide text-white shadow-xl shadow-blue-500/25 transition hover:shadow-2xl hover:shadow-emerald-500/25 disabled:cursor-not-allowed disabled:opacity-80 sm:text-lg"
        >
          <ScanSearch className={`h-5 w-5 sm:h-6 sm:w-6 ${isScanning ? 'animate-spin' : ''}`} />
          <span>{isScanning ? scanSteps[scanStepIndex % scanSteps.length] : t.scanNow}</span>
        </motion.button>
      </div>
    </section>
  )
}
