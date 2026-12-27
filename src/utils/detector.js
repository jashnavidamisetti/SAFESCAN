/**
 * SafeScan Detection Engine
 * Returns language-agnostic rule keys so changing the UI language instantly
 * re-translates every result card without needing to re-scan.
 */

const OFFICIAL_DOMAIN_RE = /\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:gov\.in|ac\.in|nic\.in|edu\.in)\b/i
const URL_REGEX = /(?:https?:\/\/)?(?:www\.)?(?:[a-z0-9-]+\.)+(?:com|in|net|org|xyz|top|ly|info|click|live|shop|site|online|club|vip|app|co|me|io|cc|tk|ml|ga|cf|gq)(?:\/[^\s,)"']*)?/gi
const SHORTENER_OR_RISKY_RE = /(?:bit\.ly|tinyurl\.com|t\.co|goo\.gl|cutt\.ly|rb\.gy|is\.gd|shorturl\.at|\.xyz\b|\.top\b|\.click\b|\.tk\b|\.ml\b|\.gq\b|\.cf\b)/i
const AMOUNT_REGEX = /(?:₹|rs\.?|inr)\s?[\d,]+(?:\.\d{1,2})?/gi

export const DETECTION_RULES = [
  // SCHOLARSHIP SCAM (weight 30)
  {
    id: 'scholarship_fee',
    pattern: /scholarship.*processing fee|processing fee.*scholarship/i,
    highlightPattern: /processing fee\s*(?:₹|rs\.?|inr)?\s*\d*/i,
    category: 'SCHOLARSHIP',
    trapKey: 'scholarshipFee',
    weight: 30,
    explanationKey: 'whyScholarshipFee',
    severity: 'danger',
  },
  {
    id: 'scholarship_approved_pay',
    pattern: /scholarship.*approved.*pay/i,
    highlightPattern: /approved/i,
    category: 'SCHOLARSHIP',
    trapKey: 'scholarshipApprovedPay',
    weight: 30,
    explanationKey: 'whyScholarshipApprovedPay',
    severity: 'danger',
  },
  {
    id: 'scholarship_pay_499',
    pattern: /pay.*499.*scholarship|scholarship.*pay.*499/i,
    highlightPattern: /pay\s*(?:processing fee\s*)?(?:₹|rs\.?)?\s*499/i,
    category: 'SCHOLARSHIP',
    trapKey: 'scholarshipPay499',
    weight: 30,
    explanationKey: 'whyScholarshipPay499',
    severity: 'danger',
  },

  // PHISHING (weight 25 each)
  {
    id: 'otp_request',
    pattern: /otp/i,
    highlightPattern: /(?:share|send|enter|give)?\s*(?:your\s+)?otp/i,
    category: 'PHISHING',
    trapKey: 'otpPhishing',
    weight: 25,
    explanationKey: 'whyOtpPhishing',
    severity: 'danger',
  },
  {
    id: 'kyc_update',
    pattern: /kyc.*update|update.*kyc/i,
    category: 'PHISHING',
    trapKey: 'kycUpdate',
    weight: 25,
    explanationKey: 'whyKycUpdate',
    severity: 'danger',
  },
  {
    id: 'verify_account',
    pattern: /verify your account/i,
    category: 'PHISHING',
    trapKey: 'verifyAccount',
    weight: 25,
    explanationKey: 'whyVerifyAccount',
    severity: 'danger',
  },
  {
    id: 'click_here_claim',
    pattern: /click here.*claim/i,
    highlightPattern: /click here/i,
    category: 'PHISHING',
    trapKey: 'clickHereClaim',
    weight: 25,
    explanationKey: 'whyClickHereClaim',
    severity: 'danger',
  },
  {
    id: 'prize_won',
    pattern: /prize.*won|won.*prize|lottery.*won/i,
    category: 'PHISHING',
    trapKey: 'prizeWon',
    weight: 25,
    explanationKey: 'whyPrizeWon',
    severity: 'danger',
  },
  {
    id: 'bank_details',
    pattern: /bank details|account number|cvv/i,
    category: 'PHISHING',
    trapKey: 'bankDetails',
    weight: 25,
    explanationKey: 'whyBankDetails',
    severity: 'danger',
  },
  {
    id: 'upi_pin',
    pattern: /upi pin/i,
    category: 'PHISHING',
    trapKey: 'upiPin',
    weight: 25,
    explanationKey: 'whyUpiPin',
    severity: 'danger',
  },

  // JOB SCAM (weight 25)
  {
    id: 'earn_5000_day',
    pattern: /earn.*5000.*day|earn\s*(?:₹|rs\.?)?\s*\d{4,}\s*\/\s*day/i,
    category: 'JOB',
    trapKey: 'earnFastJob',
    weight: 25,
    explanationKey: 'whyEarnFastJob',
    severity: 'danger',
  },
  {
    id: 'job_registration_fee',
    pattern: /registration fee.*job|pay\s+registration fee|job.*registration fee/i,
    highlightPattern: /(?:pay\s+)?registration fee\s*(?:₹|rs\.?|inr)?\s*\d*/i,
    category: 'JOB',
    trapKey: 'jobRegFee',
    weight: 25,
    explanationKey: 'whyJobRegFee',
    severity: 'danger',
  },
  {
    id: 'no_interview',
    pattern: /no interview/i,
    category: 'JOB',
    trapKey: 'noInterview',
    weight: 25,
    explanationKey: 'whyNoInterview',
    severity: 'warning',
  },
  {
    id: 'wfh_pay',
    pattern: /work from home.*pay|work from home.*fee/i,
    highlightPattern: /work from home/i,
    category: 'JOB',
    trapKey: 'wfhPay',
    weight: 25,
    explanationKey: 'whyWfhPay',
    severity: 'danger',
  },

  // DARK PATTERN / SUBSCRIPTION TRAP (weight 20)
  {
    id: 'auto_renew',
    pattern: /auto.?renew|auto.?debit|autopay/i,
    category: 'DARK_PATTERN',
    trapKey: 'autoRenew',
    weight: 20,
    explanationKey: 'whyAutoRenew',
    severity: 'danger',
  },
  {
    id: 'free_trial',
    pattern: /free trial/i,
    category: 'DARK_PATTERN',
    trapKey: 'freeTrial',
    weight: 20,
    explanationKey: 'whyFreeTrial',
    severity: 'warning',
  },
  {
    id: 'cancel_anytime',
    pattern: /cancel anytime\*?/i,
    category: 'DARK_PATTERN',
    trapKey: 'cancelAnytime',
    weight: 20,
    explanationKey: 'whyCancelAnytime',
    severity: 'warning',
  },
  {
    id: 'one_rupee_trial',
    pattern: /₹\s?1 only|rs\.?\s?1 only/i,
    category: 'DARK_PATTERN',
    trapKey: 'oneRupeeTrial',
    weight: 20,
    explanationKey: 'whyOneRupeeTrial',
    severity: 'warning',
  },
  {
    id: 'non_refundable',
    pattern: /non.?refundable/i,
    category: 'DARK_PATTERN',
    trapKey: 'nonRefundable',
    weight: 20,
    explanationKey: 'whyNonRefundable',
    severity: 'danger',
  },
  {
    id: 'hidden_charges',
    pattern: /hidden charges|terms apply/i,
    category: 'DARK_PATTERN',
    trapKey: 'hiddenCharges',
    weight: 20,
    explanationKey: 'whyHiddenCharges',
    severity: 'warning',
  },
  {
    id: 'will_be_charged',
    pattern: /will be charged|charges? may apply|debited automatically/i,
    category: 'DARK_PATTERN',
    trapKey: 'willBeCharged',
    weight: 20,
    explanationKey: 'whyWillBeCharged',
    severity: 'warning',
  },

  // URGENCY (weight 15)
  {
    id: 'only_x_left',
    pattern: /only \d+\s*(?:hours?|hrs?|mins?|minutes?|days?|seats?|slots?)?\s*left/i,
    category: 'URGENCY',
    trapKey: 'onlyXLeft',
    weight: 15,
    explanationKey: 'whyOnlyXLeft',
    severity: 'warning',
  },
  {
    id: 'ends_in_min',
    pattern: /ends in \d+\s*(?:min|minute|minutes|hr|hour|hours)/i,
    category: 'URGENCY',
    trapKey: 'endsInMin',
    weight: 15,
    explanationKey: 'whyEndsInMin',
    severity: 'warning',
  },
  {
    id: 'act_now',
    pattern: /act now|claim now|apply immediately/i,
    category: 'URGENCY',
    trapKey: 'actNow',
    weight: 15,
    explanationKey: 'whyActNow',
    severity: 'warning',
  },
  {
    id: 'last_chance',
    pattern: /last chance|final warning|expires today/i,
    category: 'URGENCY',
    trapKey: 'lastChance',
    weight: 15,
    explanationKey: 'whyLastChance',
    severity: 'warning',
  },
  {
    id: 'limited_seats',
    pattern: /limited seats|limited slots|few spots/i,
    category: 'URGENCY',
    trapKey: 'limitedSeats',
    weight: 15,
    explanationKey: 'whyLimitedSeats',
    severity: 'warning',
  },
  {
    id: 'hurry',
    pattern: /\bhurry\b/i,
    category: 'URGENCY',
    trapKey: 'hurry',
    weight: 15,
    explanationKey: 'whyHurry',
    severity: 'warning',
  },
]

function buildHighlightedParts(originalText, spans) {
  if (!spans.length) {
    return [{ text: originalText, type: 'normal' }]
  }

  // Sort by start index, then prefer danger over warning, then longer
  const sorted = [...spans].sort((a, b) => {
    if (a.start !== b.start) return a.start - b.start
    if (a.severity !== b.severity) return a.severity === 'danger' ? -1 : 1
    return (b.end - b.start) - (a.end - a.start)
  })

  // Resolve overlaps greedily
  const accepted = []
  let cursor = 0
  for (const span of sorted) {
    if (span.start < cursor) continue
    accepted.push(span)
    cursor = span.end
  }

  const parts = []
  let idx = 0
  for (const span of accepted) {
    if (span.start > idx) {
      parts.push({ text: originalText.slice(idx, span.start), type: 'normal' })
    }
    parts.push({
      text: originalText.slice(span.start, span.end),
      type: span.severity === 'danger' ? 'danger' : 'warning',
      trapKey: span.trapKey,
      category: span.category,
      weight: span.weight,
    })
    idx = span.end
  }

  if (idx < originalText.length) {
    parts.push({ text: originalText.slice(idx), type: 'normal' })
  }

  return parts
}

function findPrimaryCategory(trapsFound, isOfficial) {
  if (!trapsFound.length) {
    return isOfficial ? 'SAFE' : 'SAFE'
  }

  const totals = {}
  for (const trap of trapsFound) {
    totals[trap.category] = (totals[trap.category] || 0) + trap.weight
  }

  // Prioritize specific scam categories if they tie
  const priority = ['SCHOLARSHIP', 'JOB', 'PHISHING', 'DARK_PATTERN', 'LINK_RISK', 'URGENCY']
  let best = trapsFound[0].category
  let bestScore = -1
  for (const cat of priority) {
    if ((totals[cat] || 0) > bestScore) {
      bestScore = totals[cat] || 0
      best = cat
    }
  }
  return best
}

function extractDetectedAmounts(text) {
  const matches = text.match(AMOUNT_REGEX) || []
  return [...new Set(matches.map((m) => m.replace(/\s+/g, '')))]
}

/**
 * Main analysis function.
 * @param {string} inputText
 */
export function analyzeText(inputText = '') {
  const rawText = inputText.trim()
  if (!rawText) {
    return {
      score: 0,
      verdict: 'SAFE',
      primaryCategory: 'SAFE',
      isSubscriptionTrap: false,
      isOfficial: false,
      trapsFound: [],
      highlightedParts: [],
      detectedAmounts: [],
      plainSummaryKey: 'summarySafe',
      rawText: '',
      scannedAt: new Date().toISOString(),
    }
  }

  const trapsFound = []
  const highlightSpans = []
  let rawScore = 0

  for (const rule of DETECTION_RULES) {
    const match = rawText.match(rule.pattern)
    if (!match) continue

    const targetRegex = rule.highlightPattern || rule.pattern
    const highlightMatch = rawText.match(targetRegex) || match
    const start = highlightMatch.index ?? 0
    const matchedPhrase = highlightMatch[0].trim()
    const end = start + matchedPhrase.length

    trapsFound.push({
      id: rule.id,
      category: rule.category,
      trapKey: rule.trapKey,
      weight: rule.weight,
      explanationKey: rule.explanationKey,
      severity: rule.severity,
      matchedPhrase,
    })

    highlightSpans.push({
      start,
      end,
      severity: rule.severity,
      trapKey: rule.trapKey,
      category: rule.category,
      weight: rule.weight,
    })

    rawScore += rule.weight
  }

  // LINK RISK detection
  const urls = rawText.match(URL_REGEX) || []
  const seenUrls = new Set()
  for (const url of urls) {
    const cleanUrl = url.replace(/[.,;:!?]+$/, '')
    const lowerUrl = cleanUrl.toLowerCase()
    if (seenUrls.has(lowerUrl)) continue
    seenUrls.add(lowerUrl)

    const isOfficialUrl = OFFICIAL_DOMAIN_RE.test(lowerUrl)
    if (isOfficialUrl) continue

    const isRiskyShortener = SHORTENER_OR_RISKY_RE.test(lowerUrl)
    const start = rawText.toLowerCase().indexOf(lowerUrl)

    trapsFound.push({
      id: `link_${seenUrls.size}`,
      category: 'LINK_RISK',
      trapKey: isRiskyShortener ? 'shortLinkRisk' : 'unverifiedLink',
      weight: 20,
      explanationKey: isRiskyShortener ? 'whyShortLinkRisk' : 'whyUnverifiedLink',
      severity: isRiskyShortener ? 'danger' : 'warning',
      matchedPhrase: cleanUrl,
    })

    if (start !== -1) {
      highlightSpans.push({
        start,
        end: start + cleanUrl.length,
        severity: isRiskyShortener ? 'danger' : 'warning',
        trapKey: isRiskyShortener ? 'shortLinkRisk' : 'unverifiedLink',
        category: 'LINK_RISK',
        weight: 20,
      })
    }

    rawScore += 20
  }

  const hasOfficialDomain = OFFICIAL_DOMAIN_RE.test(rawText)
  const hasOfficialNoticeCue = /official (?:timetable|notice|website|portal)|no fee required/i.test(rawText)
  const isOfficial = hasOfficialDomain || hasOfficialNoticeCue

  let finalScore = Math.min(100, rawScore)
  if (trapsFound.length === 0) {
    if (isOfficial) {
      // Deterministic safe score between 8 and 15
      finalScore = 8 + (rawText.length % 8)
    } else {
      finalScore = 18
    }
  }

  let verdict = 'SAFE'
  if (finalScore >= 65) {
    verdict = 'SCAM'
  } else if (finalScore >= 30) {
    verdict = 'RISKY'
  }

  const primaryCategory = findPrimaryCategory(trapsFound, isOfficial)
  const isSubscriptionTrap = trapsFound.some((t) => t.category === 'DARK_PATTERN')

  let plainSummaryKey = 'summarySafe'
  if (verdict !== 'SAFE') {
    if (primaryCategory === 'SCHOLARSHIP') plainSummaryKey = 'summaryScholarship'
    else if (primaryCategory === 'JOB') plainSummaryKey = 'summaryJob'
    else if (primaryCategory === 'DARK_PATTERN') plainSummaryKey = 'summarySubscription'
    else if (primaryCategory === 'PHISHING') plainSummaryKey = 'summaryPhishing'
    else if (primaryCategory === 'LINK_RISK') plainSummaryKey = 'summaryLink'
    else plainSummaryKey = 'summaryUrgency'
  } else if (!isOfficial) {
    plainSummaryKey = 'summarySafeUnverified'
  }

  return {
    score: finalScore,
    verdict,
    primaryCategory,
    isSubscriptionTrap,
    isOfficial,
    trapsFound,
    highlightedParts: buildHighlightedParts(rawText, highlightSpans),
    detectedAmounts: extractDetectedAmounts(rawText),
    plainSummaryKey,
    rawText,
    scannedAt: new Date().toISOString(),
  }
}
