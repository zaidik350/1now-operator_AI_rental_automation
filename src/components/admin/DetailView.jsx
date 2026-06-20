import { Avatar }    from '../ui/Avatar'
import { Pill }      from '../ui/Pill'
import { RiskBar }   from '../ui/RiskBar'
import { FactorRow } from '../ui/FactorRow'
import { REC }       from '../../constants/theme'

export function DetailView({ booking:b, assessment:a, decision:d, isLoading, windowWidth, onDecide, onRerun }) {
  return (
    <div style={{ maxWidth:560, margin:'0 auto', padding:'24px 16px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:18 }}>
        <div style={{ minWidth:0, flex:1, paddingRight:12 }}>
          <div style={{ fontSize:10, color:'#9ca3af', fontFamily:'monospace', marginBottom:4 }}>
            {b.id}{b.isNew&&<span style={{ marginLeft:6, background:'#dbeafe', color:'#1d4ed8', padding:'1px 6px', borderRadius:8, fontSize:9, fontWeight:700 }}>NEW</span>}
          </div>
          <h1 style={{ margin:0, fontSize:16, fontWeight:600, wordBreak:'break-word' }}>{b.vehicle.name}</h1>
          <div style={{ fontSize:12, color:'#6b7280', marginTop:2 }}>{b.start} – {b.end} · {b.duration}d · {b.location}</div>
        </div>
        <div style={{ textAlign:'right', flexShrink:0 }}>
          <div style={{ fontSize:20, fontWeight:700 }}>${b.totalPrice}</div>
          <div style={{ fontSize:11, color:'#9ca3af' }}>${b.dailyRate}/day</div>
        </div>
      </div>

      <div style={{ background:'#fff', borderRadius:12, border:'1px solid #e5e7eb', padding:16, marginBottom:12 }}>
        <div style={{ fontSize:10, fontWeight:600, color:'#9ca3af', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:12 }}>Guest</div>
        <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:12 }}>
          <Avatar initials={b.guest.initials} color={b.guest.avatarColor}/>
          <div>
            <div style={{ fontWeight:500 }}>{b.guest.name}</div>
            <div style={{ fontSize:11, color:'#6b7280' }}>{b.guest.trips>0?`${b.guest.trips} trips`:'No prior trips'} · Account: {b.guest.accountAge}{b.guest.rating?` · ★ ${b.guest.rating}`:''}</div>
            {b.guest.email&&<div style={{ fontSize:11, color:'#9ca3af', marginTop:2 }}>{b.guest.email}</div>}
          </div>
        </div>
        <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
          <Pill ok={b.guest.verified} label="Phone & email"/>
          <Pill ok={b.guest.idVerified} label="Gov't ID"/>
        </div>
      </div>

      <div style={{ background:'#fff', borderRadius:12, border:'1px solid #e5e7eb', padding:16, marginBottom:12 }}>
        <div style={{ fontSize:10, fontWeight:600, color:'#9ca3af', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:12 }}>Booking signals</div>
        <div style={{ display:'grid', gridTemplateColumns:windowWidth<420?'1fr':'1fr 1fr', gap:'10px 16px' }}>
          {[['Vehicle value',`$${b.vehicle.value.toLocaleString()}`],['Category',b.vehicle.category],['Advance notice',b.advanceDays===0?'⚠ Same-day':b.advanceDays===1?'1 day':`${b.advanceDays} days`],['Source',b.source]].map(([l,v]) => (
            <div key={l}><div style={{ fontSize:11, color:'#9ca3af' }}>{l}</div><div style={{ fontWeight:500, fontSize:13, color:v.startsWith('⚠')?'#d97706':'#111827' }}>{v}</div></div>
          ))}
        </div>
        {b.notes&&<div style={{ marginTop:12, paddingTop:12, borderTop:'1px solid #f3f4f6', fontSize:11 }}><span style={{ color:'#9ca3af' }}>Notes: </span><span style={{ color:'#6b7280', fontStyle:'italic' }}>"{b.notes}"</span></div>}
      </div>

      <div style={{ background:'#fff', borderRadius:12, border:'1px solid #e5e7eb', padding:16 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
          <div style={{ fontSize:10, fontWeight:600, color:'#9ca3af', textTransform:'uppercase', letterSpacing:'0.08em' }}>AI Risk Check</div>
          {a&&<span style={{ fontSize:10, fontWeight:700, padding:'3px 8px', borderRadius:12, border:`1px solid ${REC[a.recommendation]?.badge.border}`, background:REC[a.recommendation]?.badge.bg, color:REC[a.recommendation]?.badge.color }}>{a.recommendation}</span>}
        </div>
        {!a&&!isLoading&&<div style={{ textAlign:'center', padding:'20px 0', fontSize:12, color:'#9ca3af' }}>Preparing check…</div>}
        {isLoading&&<div style={{ textAlign:'center', padding:'20px 0', fontSize:12, color:'#3b82f6' }}>Analyzing booking signals…</div>}
        {a&&(
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            <div style={{ padding:12, borderRadius:8, border:`1px solid ${REC[a.recommendation]?.card.border}`, background:REC[a.recommendation]?.card.bg }}>
              <div style={{ fontSize:12, fontWeight:500, color:'#374151', marginBottom:10 }}>{a.summary}</div>
              <RiskBar score={a.score}/>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:6 }}>{a.factors?.map((f,i)=><FactorRow key={i} factor={f}/>)}</div>
            {!d&&(
              <div style={{ display:'flex', gap:8, marginTop:4 }}>
                <button onClick={()=>onDecide('approved')} style={{ flex:1, background:'#16a34a', color:'#fff', border:'none', padding:9, borderRadius:8, fontSize:12, fontWeight:600, cursor:'pointer' }}>✓ Approve booking</button>
                <button onClick={()=>onDecide('declined')} style={{ flex:1, background:'#fef2f2', color:'#dc2626', border:'1px solid #fecaca', padding:9, borderRadius:8, fontSize:12, fontWeight:600, cursor:'pointer' }}>✗ Decline</button>
              </div>
            )}
            {d&&<div style={{ textAlign:'center', fontSize:12, fontWeight:500, padding:10, borderRadius:8, background:d==='approved'?'#f0fdf4':'#fef2f2', color:d==='approved'?'#15803d':'#dc2626' }}>{d==='approved'?'✓ Booking approved — guest notified':'✗ Booking declined'}</div>}
            <button onClick={onRerun} style={{ background:'#f3f4f6', border:'1px solid #d1d5db', borderRadius:8, fontSize:13, fontWeight:600, color:'#374151', cursor:'pointer', padding:10, width:'100%' }}>↺ Re-run check</button>
          </div>
        )}
      </div>
    </div>
  )
}
