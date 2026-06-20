import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Logo } from '../ui/Logo'
import { Input } from '../ui/Input'
import { registerCustomer, loginCustomer, isCustomerAuthed } from '../../utils/customerAuth'

const EMPTY_REGISTER = {
  name: '', email: '', password: '', confirm: '',
  phone: '', license: '', licenseState: '',
}

export function CustomerSignIn() {
  const [mode, setMode]       = useState('signin')
  const [error, setError]     = useState('')
  const [email, setEmail]     = useState('')
  const [password, setPassword] = useState('')
  const [form, setForm]       = useState(EMPTY_REGISTER)
  const [goBook, setGoBook]   = useState(false)

  if (isCustomerAuthed() || goBook) {
    return <Navigate to="/book" replace />
  }

  function updateForm(k, v) {
    setForm(p => ({ ...p, [k]: v }))
    setError('')
  }

  function handleSignIn(e) {
    e.preventDefault()
    const result = loginCustomer(email, password)
    if (!result.ok) { setError(result.error); return }
    setGoBook(true)
  }

  function handleRegister(e) {
    e.preventDefault()
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match.')
      return
    }
    if (!form.name || !form.email || !form.phone || !form.license) {
      setError('Please fill in all required fields.')
      return
    }
    const result = registerCustomer(form)
    if (!result.ok) { setError(result.error); return }
    setGoBook(true)
  }

  const inputStyle = { width:'100%', padding:'10px 12px', borderRadius:8, border:'1px solid #e5e7eb', fontSize:13, boxSizing:'border-box' }

  return (
    <div style={{ minHeight:'100vh', background:'#f9fafb', fontFamily:'system-ui,sans-serif' }}>
      <header style={{ background:'#fff', borderBottom:'1px solid #e5e7eb', padding:'12px 24px', display:'flex', alignItems:'center' }}>
        <Logo size={24} />
        <span style={{ fontWeight:700, fontSize:15, marginLeft:10 }}>1Now</span>
        <span style={{ fontSize:12, color:'#9ca3af', marginLeft:8 }}>Premium Vehicle Rentals</span>
      </header>

      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', padding:'40px 24px' }}>
        <div style={{ width:'100%', maxWidth:420, background:'#fff', borderRadius:16, border:'1px solid #e5e7eb', padding:'32px 28px' }}>
          <h1 style={{ margin:'0 0 6px', fontSize:20, fontWeight:700 }}>
            {mode === 'signin' ? 'Welcome back' : 'Create your account'}
          </h1>
          <p style={{ margin:'0 0 24px', fontSize:13, color:'#6b7280', lineHeight:1.5 }}>
            {mode === 'signin'
              ? 'Sign in to book faster — your details and license are saved for next time.'
              : 'Save your license and contact info once. Every future booking takes just a few clicks.'}
          </p>

          <div style={{ display:'flex', gap:8, marginBottom:24, background:'#f3f4f6', borderRadius:8, padding:4 }}>
            {['signin', 'register'].map(m => (
              <button
                key={m}
                type="button"
                onClick={() => { setMode(m); setError('') }}
                style={{
                  flex:1, padding:'8px 0', borderRadius:6, border:'none', fontSize:12, fontWeight:600, cursor:'pointer',
                  background: mode === m ? '#fff' : 'transparent',
                  color: mode === m ? '#111827' : '#6b7280',
                  boxShadow: mode === m ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
                }}
              >
                {m === 'signin' ? 'Sign in' : 'Register'}
              </button>
            ))}
          </div>

          {mode === 'signin' ? (
            <form onSubmit={handleSignIn}>
              <label style={{ display:'block', fontSize:12, fontWeight:600, color:'#374151', marginBottom:6 }}>Email</label>
              <input type="email" value={email} onChange={e => { setEmail(e.target.value); setError('') }} required autoFocus placeholder="you@email.com" style={{ ...inputStyle, marginBottom:14 }} />
              <label style={{ display:'block', fontSize:12, fontWeight:600, color:'#374151', marginBottom:6 }}>Password</label>
              <input type="password" value={password} onChange={e => { setPassword(e.target.value); setError('') }} required placeholder="Your password" style={{ ...inputStyle, marginBottom:14 }} />
              {error && <p style={{ color:'#dc2626', fontSize:12, margin:'0 0 12px' }}>{error}</p>}
              <button type="submit" style={{ width:'100%', background:'#000', color:'#fff', border:'none', padding:11, borderRadius:8, fontSize:13, fontWeight:600, cursor:'pointer' }}>
                Sign in
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister}>
              <Input label="Full name" required placeholder="Jane Smith" value={form.name} onChange={e => updateForm('name', e.target.value)} />
              <Input label="Email" required type="email" placeholder="jane@email.com" value={form.email} onChange={e => updateForm('email', e.target.value)} />
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0 16px' }}>
                <Input label="Phone" required type="tel" placeholder="+1 555 000 0000" value={form.phone} onChange={e => updateForm('phone', e.target.value)} />
                <Input label="Driver's license #" required placeholder="DL-123456" value={form.license} onChange={e => updateForm('license', e.target.value)} />
              </div>
              <Input label="License state / region" placeholder="CA, NY, Ontario…" value={form.licenseState} onChange={e => updateForm('licenseState', e.target.value)} />
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0 16px' }}>
                <Input label="Password" required type="password" placeholder="Min. 6 characters" value={form.password} onChange={e => updateForm('password', e.target.value)} />
                <Input label="Confirm password" required type="password" placeholder="Repeat password" value={form.confirm} onChange={e => updateForm('confirm', e.target.value)} />
              </div>
              {error && <p style={{ color:'#dc2626', fontSize:12, margin:'0 0 12px' }}>{error}</p>}
              <button type="submit" style={{ width:'100%', background:'#000', color:'#fff', border:'none', padding:11, borderRadius:8, fontSize:13, fontWeight:600, cursor:'pointer' }}>
                Create account
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
