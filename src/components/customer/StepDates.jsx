import { durDays, fmtDate, todayStr } from '../../utils/dates'

export function StepDates({ vehicle, startDate, endDate, location, onChange, onNext, onBack }) {
  const dur       = durDays(startDate, endDate)
  const price     = vehicle ? dur * vehicle.dailyRate : 0
  const canContinue = startDate && endDate && location

  return (
    <div>
      <h1 style={{ margin:'0 0 6px', fontSize:22, fontWeight:700 }}>When do you need it?</h1>
      <p style={{ margin:'0 0 24px', color:'#6b7280', fontSize:14 }}>Choose your pickup and return dates.</p>

      <div style={{ display:'inline-flex', alignItems:'center', gap:10, background:'#fff', border:'1px solid #e5e7eb', borderRadius:10, padding:'10px 14px', marginBottom:24 }}>
        <div style={{ width:36, height:36, borderRadius:8, background:vehicle.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:18 }}>{vehicle.emoji}</div>
        <div><div style={{ fontWeight:600, fontSize:13 }}>{vehicle.name}</div><div style={{ fontSize:11, color:'#9ca3af' }}>{vehicle.category} · ${vehicle.dailyRate}/day</div></div>
        <button onClick={onBack} style={{ background:'none', border:'none', fontSize:11, color:'#3b82f6', cursor:'pointer', marginLeft:8 }}>Change</button>
      </div>

      <div style={{ background:'#fff', borderRadius:12, border:'1px solid #e5e7eb', padding:20, marginBottom:16 }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 }}>
          <div>
            <label style={{ display:'block', fontSize:12, fontWeight:500, color:'#374151', marginBottom:5 }}>Pickup date <span style={{ color:'#ef4444' }}>*</span></label>
            <input type="date" min={todayStr()} value={startDate} onChange={e => { onChange('startDate', e.target.value); if (endDate && e.target.value > endDate) onChange('endDate', '') }} style={{ width:'100%', padding:'9px 12px', borderRadius:8, border:'1px solid #d1d5db', fontSize:13, outline:'none', boxSizing:'border-box' }} />
          </div>
          <div>
            <label style={{ display:'block', fontSize:12, fontWeight:500, color:'#374151', marginBottom:5 }}>Return date <span style={{ color:'#ef4444' }}>*</span></label>
            <input type="date" min={startDate||todayStr()} value={endDate} onChange={e => onChange('endDate', e.target.value)} style={{ width:'100%', padding:'9px 12px', borderRadius:8, border:'1px solid #d1d5db', fontSize:13, outline:'none', boxSizing:'border-box' }} />
          </div>
        </div>
        <div>
          <label style={{ display:'block', fontSize:12, fontWeight:500, color:'#374151', marginBottom:5 }}>Pickup city <span style={{ color:'#ef4444' }}>*</span></label>
          <input type="text" placeholder="e.g. Los Angeles, CA" value={location} onChange={e => onChange('location', e.target.value)} style={{ width:'100%', padding:'9px 12px', borderRadius:8, border:'1px solid #d1d5db', fontSize:13, outline:'none', boxSizing:'border-box' }} />
        </div>
      </div>

      {startDate && endDate && (
        <div style={{ background:'#f0fdf4', border:'1px solid #bbf7d0', borderRadius:10, padding:'14px 18px', marginBottom:20, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div style={{ fontSize:13, color:'#374151' }}>{fmtDate(startDate)} → {fmtDate(endDate)} · {dur} day{dur!==1?'s':''}</div>
          <div style={{ fontWeight:700, fontSize:18, color:'#111827' }}>${price.toLocaleString()} total</div>
        </div>
      )}

      <div style={{ display:'flex', gap:10, justifyContent:'space-between' }}>
        <button onClick={onBack} style={{ background:'#f3f4f6', color:'#374151', border:'1px solid #d1d5db', padding:'11px 20px', borderRadius:8, fontSize:13, fontWeight:600, cursor:'pointer' }}>← Back</button>
        <button onClick={onNext} disabled={!canContinue} style={{ background:canContinue?'#000':'#d1d5db', color:'#fff', border:'none', padding:'11px 28px', borderRadius:8, fontSize:13, fontWeight:600, cursor:canContinue?'pointer':'not-allowed' }}>Continue →</button>
      </div>
    </div>
  )
}
