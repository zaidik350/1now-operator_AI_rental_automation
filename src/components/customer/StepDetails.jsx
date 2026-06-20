import { Link } from 'react-router-dom'
import { fmtDate, durDays } from '../../utils/dates'

export function StepDetails({ vehicle, customer, startDate, endDate, location, notes, onNotesChange, onSubmit, onBack, submitting }) {
  const dur   = durDays(startDate, endDate)
  const price = vehicle ? dur * vehicle.dailyRate : 0

  return (
    <div>
      <h1 style={{ margin:'0 0 6px', fontSize:22, fontWeight:700 }}>Confirm your request</h1>
      <p style={{ margin:'0 0 24px', color:'#6b7280', fontSize:14 }}>Your saved details are below — add any notes for this trip and submit.</p>

      <div style={{ background:'#fff', borderRadius:12, border:'1px solid #e5e7eb', padding:20, marginBottom:16 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
          <div style={{ fontSize:10, fontWeight:600, color:'#9ca3af', textTransform:'uppercase', letterSpacing:'0.08em' }}>Your saved profile</div>
          <Link to="/profile" style={{ fontSize:11, fontWeight:600, color:'#3b82f6', textDecoration:'none' }}>Edit →</Link>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px 20px', fontSize:13 }}>
          <div><div style={{ fontSize:11, color:'#9ca3af', marginBottom:2 }}>Name</div><div style={{ fontWeight:500 }}>{customer.name}</div></div>
          <div><div style={{ fontSize:11, color:'#9ca3af', marginBottom:2 }}>Email</div><div style={{ fontWeight:500 }}>{customer.email}</div></div>
          <div><div style={{ fontSize:11, color:'#9ca3af', marginBottom:2 }}>Phone</div><div style={{ fontWeight:500 }}>{customer.phone}</div></div>
          <div><div style={{ fontSize:11, color:'#9ca3af', marginBottom:2 }}>Driver's license</div><div style={{ fontWeight:500, fontFamily:'monospace' }}>{customer.license}</div></div>
          {customer.licenseState && (
            <div><div style={{ fontSize:11, color:'#9ca3af', marginBottom:2 }}>License region</div><div style={{ fontWeight:500 }}>{customer.licenseState}</div></div>
          )}
        </div>
      </div>

      <div style={{ background:'#fff', borderRadius:12, border:'1px solid #e5e7eb', padding:'16px 20px', marginBottom:16 }}>
        <label style={{ display:'block', fontSize:12, fontWeight:500, color:'#374151', marginBottom:5 }}>
          Notes for this booking <span style={{ color:'#9ca3af', fontWeight:400 }}>(optional)</span>
        </label>
        <textarea
          value={notes}
          onChange={e => onNotesChange(e.target.value)}
          placeholder="Special requests, pickup instructions…"
          rows={3}
          style={{ width:'100%', padding:'9px 12px', borderRadius:8, border:'1px solid #d1d5db', fontSize:13, outline:'none', boxSizing:'border-box', resize:'vertical', fontFamily:'system-ui,sans-serif' }}
        />
      </div>

      <div style={{ background:'#f9fafb', border:'1px solid #e5e7eb', borderRadius:10, padding:'12px 16px', margin:'16px 0', fontSize:12, color:'#6b7280', display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:8 }}>
        <span>🚗 {vehicle.name}</span>
        <span>📅 {fmtDate(startDate)} – {fmtDate(endDate)} ({dur}d)</span>
        <span>📍 {location}</span>
        <span style={{ fontWeight:700, color:'#111827' }}>💳 ${price.toLocaleString()}</span>
      </div>

      <div style={{ display:'flex', gap:10, justifyContent:'space-between' }}>
        <button onClick={onBack} style={{ background:'#f3f4f6', color:'#374151', border:'1px solid #d1d5db', padding:'11px 20px', borderRadius:8, fontSize:13, fontWeight:600, cursor:'pointer' }}>← Back</button>
        <button onClick={onSubmit} disabled={submitting} style={{ background:!submitting?'#000':'#d1d5db', color:'#fff', border:'none', padding:'11px 28px', borderRadius:8, fontSize:13, fontWeight:600, cursor:!submitting?'pointer':'not-allowed' }}>
          {submitting ? 'Submitting…' : 'Submit request →'}
        </button>
      </div>
    </div>
  )
}
