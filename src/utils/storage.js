const KEY = '1now-mvp-v3'
const ASSESSMENTS_KEY = '1now-mvp-v3-assessments'
const DECISIONS_KEY = '1now-mvp-v3-decisions'
const CUSTOMERS_KEY = '1now-mvp-v3-customers'

export { KEY, ASSESSMENTS_KEY, DECISIONS_KEY, CUSTOMERS_KEY }

export function loadDB() {
  try { const r = localStorage.getItem(KEY); return r ? JSON.parse(r) : null }
  catch { return null }
}

export function saveDB(data) {
  try { localStorage.setItem(KEY, JSON.stringify(data)) }
  catch {}
}

export function loadAssessments() {
  try { const r = localStorage.getItem(ASSESSMENTS_KEY); return r ? JSON.parse(r) : null }
  catch { return null }
}

export function saveAssessments(data) {
  try { localStorage.setItem(ASSESSMENTS_KEY, JSON.stringify(data)) }
  catch {}
}

export function loadDecisions() {
  try { const r = localStorage.getItem(DECISIONS_KEY); return r ? JSON.parse(r) : null }
  catch { return null }
}

export function saveDecisions(data) {
  try { localStorage.setItem(DECISIONS_KEY, JSON.stringify(data)) }
  catch {}
}

export function loadCustomers() {
  try { const r = localStorage.getItem(CUSTOMERS_KEY); return r ? JSON.parse(r) : null }
  catch { return null }
}

export function saveCustomers(data) {
  try { localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(data)) }
  catch {}
}
