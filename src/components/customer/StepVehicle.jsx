import { FLEET } from '../../constants/fleet'

export function StepVehicle({ selected, onSelect, onNext }) {
  return (
    <div>
      <h1 style={{ margin:'0 0 6px', fontSize:22, fontWeight:700 }}>What would you like to drive?</h1>
      <p style={{ margin:'0 0 24px', color:'#6b7280', fontSize:14 }}>Select a vehicle to get started.</p>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(180px,1fr))', gap:12 }}>
        {FLEET.map(v => (
          <div key={v.id} onClick={() => onSelect(v)} style={{ background:'#fff', borderRadius:12, padding:16, cursor:'pointer', border:`2px solid ${selected?.id===v.id?v.accent:'#e5e7eb'}`, boxShadow:selected?.id===v.id?`0 0 0 3px ${v.accent}22`:'none', transition:'all 0.15s' }}>
            <div style={{ width:44, height:44, borderRadius:10, background:v.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, marginBottom:12 }}>{v.emoji}</div>
            <div style={{ fontWeight:600, fontSize:13, marginBottom:4, lineHeight:1.3 }}>{v.name}</div>
            <div style={{ fontSize:11, color:'#9ca3af', marginBottom:8 }}>{v.category}</div>
            <div style={{ fontWeight:700, fontSize:15 }}>${v.dailyRate}<span style={{ fontWeight:400, fontSize:11, color:'#9ca3af' }}>/day</span></div>
          </div>
        ))}
      </div>
      <div style={{ marginTop:24, display:'flex', justifyContent:'flex-end' }}>
        <button onClick={onNext} disabled={!selected} style={{ background:selected?'#000':'#d1d5db', color:'#fff', border:'none', padding:'11px 28px', borderRadius:8, fontSize:13, fontWeight:600, cursor:selected?'pointer':'not-allowed' }}>Continue →</button>
      </div>
    </div>
  )
}
