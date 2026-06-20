import { computeBaseRisk } from './riskScoring'

const API_URL = 'https://api.anthropic.com/v1/messages'

function buildPrompt(booking, baseRisk) {
  const triggeredFlags = Object.entries(baseRisk.flags)
    .filter(([, value]) => value)
    .map(([name]) => name)

  return `You are writing operator-facing risk reasoning for a vehicle rental platform.

Important:
- The score and recommendation are already decided by a rules engine.
- Do not override, reinterpret, or restate the score, recommendation, or risk level.
- Your job is only to explain the decision in clear, concise language.

Booking signals:
- Guest name: ${booking.guest.name} | Email: ${booking.guest.email || 'not provided'}
- Prior trips: ${booking.guest.trips} | Account age: ${booking.guest.accountAge} (${booking.guest.accountAgeDays} days)
- Rating: ${booking.guest.rating ?? 'none (new)'} | Phone verified: ${booking.guest.verified} | ID verified: ${booking.guest.idVerified}
- Vehicle: ${booking.vehicle.name} | Value: $${booking.vehicle.value.toLocaleString()} | Category: ${booking.vehicle.category}
- Duration: ${booking.duration} days | Advance notice: ${booking.advanceDays === 0 ? 'same-day' : booking.advanceDays + ' day(s)'}
- Total: $${booking.totalPrice} | Daily: $${booking.dailyRate} | Source: ${booking.source} | Location: ${booking.location}
- Notes: "${booking.notes || 'none'}"

Rules engine result:
- Score: ${baseRisk.score}
- Risk level: ${baseRisk.riskLevel}
- Recommendation: ${baseRisk.recommendation}
- Triggered flags: ${triggeredFlags.length ? triggeredFlags.join(', ') : 'none'}

Return ONLY valid JSON with this exact shape:
{"summary":"one sentence for operator","factors":[{"label":"2-4 words","detail":"one sentence","type":"positive"|"negative"|"neutral"}]}

Write 4-6 factors. Focus on the strongest supporting signals and explain them plainly. Do not mention score, risk level, or recommendation in the JSON.`
}

export async function runAICheck(booking) {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
  if (!apiKey) throw new Error('Missing VITE_ANTHROPIC_API_KEY in .env.local')

  const baseRisk = computeBaseRisk(booking)

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 1000,
      messages: [{ role: 'user', content: buildPrompt(booking, baseRisk) }],
    }),
  })

  if (!res.ok) throw new Error(`Anthropic API error ${res.status}`)
  const data = await res.json()
  const txt  = data.content?.find(x => x.type === 'text')?.text || '{}'
  const narrative = JSON.parse(txt.replace(/```json|```/g, '').trim())

  return {
    riskLevel: baseRisk.riskLevel,
    score: baseRisk.score,
    recommendation: baseRisk.recommendation,
    summary: narrative.summary,
    factors: narrative.factors,
  }
}
