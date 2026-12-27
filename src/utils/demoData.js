export const DEMO_EXAMPLES = [
  {
    id: 'scholarship',
    emoji: '🎓',
    labelKey: 'demoScholarship',
    category: 'SCHOLARSHIP',
    text: 'Congratulations! Your PM Scholarship of Rs.50,000 is APPROVED. Pay processing fee Rs.499 only to claim. Click here bit.ly/pm-scholarship-claim Act now, only 2 hours left! Share OTP to verify.',
  },
  {
    id: 'trial',
    emoji: '💳',
    labelKey: 'demoTrial',
    category: 'DARK_PATTERN',
    text: 'Start FREE Trial! ₹1 only for first month. Cancel anytime*. By continuing you agree to auto-renew at ₹999/month. Non-refundable. Hidden charges may apply.',
  },
  {
    id: 'job',
    emoji: '💼',
    labelKey: 'demoJob',
    category: 'JOB',
    text: 'Work From Home! Earn 5000/day no interview direct joining. Pay registration fee Rs.999 to get ID card. Limited seats hurry!',
  },
  {
    id: 'safe',
    emoji: '✅',
    labelKey: 'demoSafe',
    category: 'SAFE',
    text: 'MVGR College Notice: Semester exams start from Dec 15. Check official timetable on mvgrce.ac.in. No fee required. Contact exam cell for queries.',
  },
]

export function getDemoOcrText(fileName = '') {
  const lower = fileName.toLowerCase()
  if (lower.includes('job') || lower.includes('work') || lower.includes('wfh') || lower.includes('offer')) {
    return DEMO_EXAMPLES[2].text
  }
  if (
    lower.includes('trial') ||
    lower.includes('sub') ||
    lower.includes('bill') ||
    lower.includes('upi') ||
    lower.includes('pay') ||
    lower.includes('ott') ||
    lower.includes('plan')
  ) {
    return DEMO_EXAMPLES[1].text
  }
  if (
    lower.includes('safe') ||
    lower.includes('mvgr') ||
    lower.includes('college') ||
    lower.includes('exam') ||
    lower.includes('notice') ||
    lower.includes('timetable')
  ) {
    return DEMO_EXAMPLES[3].text
  }
  return DEMO_EXAMPLES[0].text
}
