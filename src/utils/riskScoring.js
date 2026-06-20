const SUSPICIOUS_KEYWORDS = [
  'cash only', 'cash payment', 'no id', 'flexible on pickup',
  'tonight', 'avoid', 'skip deposit', 'no deposit',
]

function hasSuspiciousNotes(notes = '') {
  const lower = notes.toLowerCase()
  return SUSPICIOUS_KEYWORDS.some(k => lower.includes(k))
}

export function computeBaseRisk(booking) {
  const { guest, vehicle, advanceDays, notes } = booking

  const flags = {
    newAccountNoHistory: guest.accountAgeDays < 7 && guest.trips === 0,
    idNotVerified: !guest.idVerified,
    contactNotVerified: !guest.verified,
    highValueLastMinute: vehicle.value > 100000 && advanceDays < 2,
    sameDayRequest: advanceDays === 0,
    suspiciousNotes: hasSuspiciousNotes(notes),
  }

  let score = 0
  if (flags.newAccountNoHistory)   score += 25
  if (flags.idNotVerified)         score += 20
  if (flags.contactNotVerified)    score += 15
  if (flags.highValueLastMinute)   score += 20
  if (flags.sameDayRequest)        score += 15
  if (flags.suspiciousNotes)       score += 10

  if (guest.trips >= 5 && guest.rating >= 4.5) score -= 15
  if (guest.accountAgeDays > 180)              score -= 10

  score = Math.max(0, Math.min(100, score))

  const hardFlagCount = Object.values(flags).filter(Boolean).length

  let recommendation
  if (score >= 70 && hardFlagCount >= 2) recommendation = 'DECLINE'
  else if (score >= 40 || hardFlagCount >= 1) recommendation = 'REVIEW'
  else recommendation = 'APPROVE'

  // Guardrail: a single weak signal should never escalate straight to DECLINE.
  if (hardFlagCount <= 1 && recommendation === 'DECLINE') recommendation = 'REVIEW'

  const riskLevel = score <= 33 ? 'LOW' : score <= 60 ? 'MEDIUM' : 'HIGH'

  return { score, recommendation, riskLevel, flags, hardFlagCount }
}
