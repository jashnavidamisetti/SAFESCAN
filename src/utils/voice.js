export const SPEECH_LANG_MAP = {
  en: 'en-IN',
  te: 'te-IN',
  hi: 'hi-IN',
  ta: 'ta-IN',
}

export function isSpeechRecognitionSupported() {
  if (typeof window === 'undefined') return false
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)
}

export function isSpeechSynthesisSupported() {
  if (typeof window === 'undefined') return false
  return Boolean('speechSynthesis' in window)
}

/**
 * Starts Speech-to-Text using the Web Speech API.
 * Returns a stop function and an instance handle.
 */
export function startSpeechRecognition({
  lang = 'en',
  onResult,
  onError,
  onEnd,
  onStart,
}) {
  const SpeechRecognition =
    typeof window !== 'undefined'
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null

  if (!SpeechRecognition) {
    onError?.('not-supported')
    return null
  }

  const recognition = new SpeechRecognition()
  recognition.lang = SPEECH_LANG_MAP[lang] || 'en-IN'
  recognition.continuous = true
  recognition.interimResults = true
  recognition.maxAlternatives = 1

  recognition.onstart = () => {
    onStart?.()
  }

  recognition.onresult = (event) => {
    let finalTranscript = ''
    let interimTranscript = ''

    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const result = event.results[i]
      const transcript = result[0]?.transcript || ''
      if (result.isFinal) {
        finalTranscript += transcript + ' '
      } else {
        interimTranscript += transcript
      }
    }

    onResult?.({
      finalTranscript: finalTranscript.trim(),
      interimTranscript: interimTranscript.trim(),
    })
  }

  recognition.onerror = (event) => {
    onError?.(event.error || 'unknown')
  }

  recognition.onend = () => {
    onEnd?.()
  }

  try {
    recognition.start()
  } catch (err) {
    onError?.('start-failed')
    return null
  }

  return recognition
}

/**
 * Finds the best available TTS voice for a language code (e.g. te-IN).
 */
function pickVoiceForLang(langCode) {
  const voices = window.speechSynthesis.getVoices() || []
  if (!voices.length) return null

  const exact = voices.find((v) => v.lang?.toLowerCase() === langCode.toLowerCase())
  if (exact) return exact

  const prefix = langCode.split('-')[0].toLowerCase()
  const partial = voices.find((v) => v.lang?.toLowerCase().startsWith(prefix))
  if (partial) return partial

  const fallback =
    voices.find((v) => v.lang?.toLowerCase() === 'en-in') ||
    voices.find((v) => v.lang?.toLowerCase().startsWith('en'))
  return fallback || null
}

/**
 * Speaks the given explanation aloud using browser speechSynthesis.
 */
export function speakText({ text, lang = 'en', rate = 0.9, onStart, onEnd, onError }) {
  if (!isSpeechSynthesisSupported()) {
    onError?.('not-supported')
    return false
  }

  try {
    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    const langCode = SPEECH_LANG_MAP[lang] || 'en-IN'
    utterance.lang = langCode
    utterance.rate = rate
    utterance.pitch = 1

    const matchedVoice = pickVoiceForLang(langCode)
    if (matchedVoice) {
      utterance.voice = matchedVoice
    }

    utterance.onstart = () => onStart?.()
    utterance.onend = () => onEnd?.()
    utterance.onerror = (e) => {
      if (e.error === 'interrupted' || e.error === 'canceled') {
        onEnd?.()
        return
      }
      onError?.(e.error || 'tts-error')
    }

    window.speechSynthesis.speak(utterance)
    return true
  } catch (err) {
    onError?.('tts-error')
    return false
  }
}

export function stopSpeaking() {
  if (!isSpeechSynthesisSupported()) return
  window.speechSynthesis.cancel()
}
