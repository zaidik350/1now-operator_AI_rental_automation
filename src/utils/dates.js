export const durDays  = (s, e) => (!s || !e) ? 1 : Math.max(1, Math.ceil((new Date(e) - new Date(s)) / 86400000))
export const advDays  = (s) => { if (!s) return 0; const t = new Date(); t.setHours(0,0,0,0); return Math.max(0, Math.ceil((new Date(s) - t) / 86400000)) }
export const fmtDate  = (d) => !d ? '' : new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month:'short', day:'numeric' })
export const todayStr = () => new Date().toISOString().split('T')[0]
export const tripsNum = (v) => ({ '0':0, '1-5':3, '5-10':7, '10+':15 }[v] ?? 0)
export const tripsAge = (t) => t === 0
  ? { age:'New account', days:1 }
  : t <= 5
    ? { age:'3–6 months', days:120 }
    : t <= 10
      ? { age:'about 1 year', days:365 }
      : { age:'2+ years', days:730 }
