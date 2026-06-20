import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Logo } from '../ui/Logo'
import { Input } from '../ui/Input'
import { getCurrentCustomer, updateCustomerProfile, signOutCustomer } from '../../utils/customerAuth'

export function CustomerProfile() {
  const navigate = useNavigate()
  const customer = getCurrentCustomer()
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({
    name: customer?.name || '',
    phone: customer?.phone || '',
    license: customer?.license || '',
    licenseState: customer?.licenseState || '',
  })

  if (!customer) return null

  function update(k, v) {
    setForm(p => ({ ...p, [k]: v }))
    setSaved(false)
  }

  function handleSave(e) {
    e.preventDefault()
    updateCustomerProfile(customer.id, form)
    setSaved(true)
  }

  function handleSignOut() {
    signOutCustomer()
    navigate('/signin', { replace: true })
  }

  return (
    <div style={{ minHeight:'100vh', background:'#f9fafb', fontFamily:'system-ui,sans-serif' }}>
      <header style={{ background:'#fff', borderBottom:'1px solid #e5e7eb', padding:'12px 24px', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <Logo size={24} />
          <span style={{ fontWeight:700, fontSize:15 }}>1Now</span>
        </div>
        <Link to="/book" style={{ fontSize:12, fontWeight:600, color:'#6b7280', textDecoration:'none' }}>← Back to booking</Link>
      </header>

      <div style={{ maxWidth:480, margin:'0 auto', padding:'32px 20px' }}>
        <h1 style={{ margin:'0 0 6px', fontSize:22, fontWeight:700 }}>My account</h1>
        <p style={{ margin:'0 0 24px', color:'#6b7280', fontSize:14 }}>Update your saved details for faster bookings.</p>

        <form onSubmit={handleSave} style={{ background:'#fff', borderRadius:12, border:'1px solid #e5e7eb', padding:'20px 20px 6px' }}>
          <Input label="Email" value={customer.email} disabled style={{ background:'#f9fafb', color:'#6b7280' }} />
          <Input label="Full name" required value={form.name} onChange={e => update('name', e.target.value)} />
          <Input label="Phone" required type="tel" value={form.phone} onChange={e => update('phone', e.target.value)} />
          <Input label="Driver's license #" required value={form.license} onChange={e => update('license', e.target.value)} />
          <Input label="License state / region" value={form.licenseState} onChange={e => update('licenseState', e.target.value)} />

          <div style={{ background:'#f9fafb', borderRadius:8, padding:'10px 14px', marginBottom:16, fontSize:12, color:'#6b7280' }}>
            Total bookings on 1Now: <strong style={{ color:'#111827' }}>{customer.totalBookings || 0}</strong>
          </div>

          {saved && <p style={{ color:'#15803d', fontSize:12, margin:'0 0 12px' }}>Profile saved.</p>}

          <div style={{ display:'flex', gap:10, marginBottom:16 }}>
            <button type="submit" style={{ flex:1, background:'#000', color:'#fff', border:'none', padding:11, borderRadius:8, fontSize:13, fontWeight:600, cursor:'pointer' }}>
              Save changes
            </button>
            <button type="button" onClick={handleSignOut} style={{ background:'#f3f4f6', color:'#374151', border:'1px solid #d1d5db', padding:'11px 16px', borderRadius:8, fontSize:13, fontWeight:600, cursor:'pointer' }}>
              Sign out
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
