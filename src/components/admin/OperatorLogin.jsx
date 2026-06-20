import { useState } from 'react'
import { Logo } from '../ui/Logo'

const AUTH_KEY = '1now-operator-auth'

export function isOperatorAuthed() {
  return sessionStorage.getItem(AUTH_KEY) === '1'
}

export function OperatorLogin({ onSuccess }) {
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const expected = import.meta.env.VITE_OPERATOR_PASSWORD
    if (!expected) {
      setError('Operator portal is not configured. Set VITE_OPERATOR_PASSWORD in .env.local.')
      return
    }
    if (password === expected) {
      sessionStorage.setItem(AUTH_KEY, '1')
      onSuccess()
    } else {
      setError('Incorrect password.')
    }
  }

  return (
    <div style={{ minHeight:'100vh', background:'#f9fafb', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'system-ui,sans-serif', padding:24 }}>
      <form onSubmit={handleSubmit} style={{ width:'100%', maxWidth:380, background:'#fff', borderRadius:16, border:'1px solid #e5e7eb', padding:'36px 32px' }}>
        <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:24 }}>
          <Logo size={24} />
          <div>
            <div style={{ fontWeight:700, fontSize:15 }}>Operator Portal</div>
            <div style={{ fontSize:12, color:'#9ca3af' }}>Authorized access only</div>
          </div>
        </div>
        <label style={{ display:'block', fontSize:12, fontWeight:600, color:'#374151', marginBottom:6 }}>Password</label>
        <input
          type="password"
          value={password}
          onChange={e => { setPassword(e.target.value); setError('') }}
          autoFocus
          placeholder="Enter operator password"
          style={{ width:'100%', padding:'10px 12px', borderRadius:8, border:'1px solid #e5e7eb', fontSize:13, marginBottom:12, boxSizing:'border-box' }}
        />
        {error && <p style={{ color:'#dc2626', fontSize:12, margin:'0 0 12px' }}>{error}</p>}
        <button type="submit" style={{ width:'100%', background:'#000', color:'#fff', border:'none', padding:10, borderRadius:8, fontSize:13, fontWeight:600, cursor:'pointer' }}>
          Sign in
        </button>
      </form>
    </div>
  )
}
