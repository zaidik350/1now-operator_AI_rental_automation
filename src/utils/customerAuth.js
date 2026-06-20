import { loadCustomers, saveCustomers } from './storage'

const SESSION_KEY = '1now-customer-session'

export function isCustomerAuthed() {
  return !!sessionStorage.getItem(SESSION_KEY)
}

export function getCustomerId() {
  return sessionStorage.getItem(SESSION_KEY)
}

export function signInCustomer(id) {
  sessionStorage.setItem(SESSION_KEY, id)
}

export function signOutCustomer() {
  sessionStorage.removeItem(SESSION_KEY)
}

export function getCurrentCustomer() {
  const id = getCustomerId()
  if (!id) return null
  const customers = loadCustomers() || []
  return customers.find(c => c.id === id) || null
}

export function registerCustomer({ email, password, name, phone, license, licenseState }) {
  const customers = loadCustomers() || []
  const normalized = email.trim().toLowerCase()
  if (customers.some(c => c.email === normalized)) {
    return { ok: false, error: 'An account with this email already exists.' }
  }
  const customer = {
    id: `C-${Date.now()}`,
    email: normalized,
    password,
    name: name.trim(),
    phone: phone.trim(),
    license: license.trim(),
    licenseState: (licenseState || '').trim(),
    totalBookings: 0,
    createdAt: Date.now(),
  }
  saveCustomers([...customers, customer])
  signInCustomer(customer.id)
  return { ok: true, customer }
}

export function loginCustomer(email, password) {
  const customers = loadCustomers() || []
  const normalized = email.trim().toLowerCase()
  const customer = customers.find(c => c.email === normalized && c.password === password)
  if (!customer) return { ok: false, error: 'Invalid email or password.' }
  signInCustomer(customer.id)
  return { ok: true, customer }
}

export function updateCustomerProfile(id, updates) {
  const customers = loadCustomers() || []
  const idx = customers.findIndex(c => c.id === id)
  if (idx === -1) return null
  const next = { ...customers[idx], ...updates }
  customers[idx] = next
  saveCustomers(customers)
  return next
}

export function incrementCustomerBookings(id) {
  const customer = getCurrentCustomer()
  if (!customer || customer.id !== id) return null
  return updateCustomerProfile(id, { totalBookings: (customer.totalBookings || 0) + 1 })
}

export function tripsValueFromCount(n) {
  if (!n || n === 0) return '0'
  if (n <= 5) return '1-5'
  if (n <= 10) return '5-10'
  return '10+'
}
