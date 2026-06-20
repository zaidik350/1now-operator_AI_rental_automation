import { Avatar }    from '../ui/Avatar'
import { RiskBar }   from '../ui/RiskBar'
import { FactorRow } from '../ui/FactorRow'
import { REC }       from '../../constants/theme'

export function BatchRow({ booking:b, assessment:ba, decision:bd, isLoading, isExpanded, onToggleExpand, onDecide }) {
  const rec = ba?.recommendation
  return (
    <div style={{ background:'#fff', borderRadius:10, border:`1px solid ${bd==='approved'?'#bbf7d0':bd==='declined'?'#fecaca':isExpanded?'#c7d2fe':'#e5e7eb'}`, overflow:'hidden', transition:'border-color 0.15s' }}>
      <div onClick={() => ba && onToggleExpand()} style={{ display:'grid', gridTemplateColumns:'2fr 2fr 1fr 110px 90px 150px 28px', gap:10, alignItems:'center', padding:'12px 14px', cursor:ba?'pointer':'default', background:isExpanded?'#f8f9ff':'transparent' }}>

        <div style={{ display:'flex', alignItems:'center', gap:8, justifyContent:'center', minWidth:0 }}>
          <Avatar initials={b.guest.initials} color={b.guest.avatarColor} size="sm"/>
          <div style={{ minWidth:0 }}>
            <div style={{ fontWeight:500, fontSize:12, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{b.guest.name}</div>
            <div style={{ fontSize:10, color:'#9ca3af', whiteSpace:'nowrap' }}>{b.guest.trips>0?`${b.guest.trips} trips`:'No trips'} · {b.guest.accountAge}</div>
          </div>
        </div>

        <div style={{ textAlign:'center', minWidth:0 }}>
          <div style={{ fontWeight:500, fontSize:12, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{b.vehicle.name}</div>
          <div style={{ fontSize:10, color:'#9ca3af' }}>{b.vehicle.category} · ${b.vehicle.value.toLocaleString()}</div>
        </div>

        <div style={{ textAlign:'center' }}>
          <div style={{ fontWeight:600, fontSize:13 }}>${b.totalPrice}</div>
          <div style={{ fontSize:10, color:'#9ca3af' }}>{b.duration}d</div>
        </div>

        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', width:'100%', overflow:'hidden' }}>
          {isLoading && <div style={{ fontSize:10, color:'#3b82f6' }}>Checking…</div>}
          {!isLoading && ba && (
            <div style={{ width:'100%' }}>
              <RiskBar score={ba.score} compact/>
              <div style={{ fontSize:10, fontFamily:'monospace', fontWeight:700, marginTop:3, textAlign:'center', color:ba.score<=33?'#16a34a':ba.score<=60?'#d97706':'#dc2626' }}>{ba.score}/100</div>
            </div>
          )}
          {!isLoading && !ba && <div style={{ fontSize:11, color:'#d1d5db' }}>—</div>}
        </div>

        <div style={{ display:'flex', justifyContent:'center', alignItems:'center' }}>
          {rec && <span style={{ fontSize:10, fontWeight:700, padding:'3px 8px', borderRadius:10, border:`1px solid ${REC[rec]?.badge.border}`, background:REC[rec]?.badge.bg, color:REC[rec]?.badge.color, whiteSpace:'nowrap' }}>{rec}</span>}
          {(isLoading || (!ba && !isLoading)) && <span style={{ fontSize:11, color:'#d1d5db' }}>—</span>}
        </div>

        <div style={{ display:'flex', justifyContent:'center', alignItems:'center' }} onClick={e => e.stopPropagation()}>
          {!bd && ba && (
            <div style={{ display:'flex', gap:5, width:'100%' }}>
              <button onClick={() => onDecide('approved')} style={{ flex:1, background:'#16a34a', color:'#fff', border:'none', padding:'6px 4px', borderRadius:6, fontSize:11, fontWeight:600, cursor:'pointer' }}>✓ OK</button>
              <button onClick={() => onDecide('declined')} style={{ flex:1, background:'#fef2f2', color:'#dc2626', border:'1px solid #fecaca', padding:'6px 4px', borderRadius:6, fontSize:11, fontWeight:600, cursor:'pointer' }}>✗ No</button>
            </div>
          )}
          {!bd && isLoading && <div style={{ fontSize:10, color:'#9ca3af' }}>Analyzing…</div>}
          {!bd && !ba && !isLoading && <div style={{ fontSize:10, color:'#d1d5db' }}>Pending</div>}
          {bd && <div style={{ fontSize:11, fontWeight:600, color:bd==='approved'?'#15803d':'#dc2626', whiteSpace:'nowrap' }}>{bd==='approved'?'✓ Approved':'✗ Declined'}</div>}
        </div>

        <div style={{ display:'flex', justifyContent:'center', alignItems:'center' }}>
          {ba && <span style={{ fontSize:12, color:'#9ca3af', display:'inline-block', transform:isExpanded?'rotate(180deg)':'rotate(0deg)', transition:'transform 0.2s' }}>▾</span>}
        </div>
      </div>

      {isExpanded && ba && (
        <div style={{ borderTop:'1px solid #e5e7eb', padding:'16px 18px', background:'#f8f9ff' }}>
          <div style={{ padding:'10px 14px', borderRadius:8, marginBottom:12, border:`1px solid ${REC[rec]?.card?.border||'#e5e7eb'}`, background:REC[rec]?.card?.bg||'#f9fafb' }}>
            <div style={{ fontSize:12, fontWeight:500, color:'#374151', marginBottom:10 }}>{ba.summary}</div>
            <RiskBar score={ba.score}/>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:6 }}>{ba.factors?.map((f,i) => <FactorRow key={i} factor={f}/>)}</div>
        </div>
      )}
    </div>
  )
}
