import { Logo }   from '../ui/Logo'
import { Avatar } from '../ui/Avatar'
import { LEVEL_COLOR } from '../../constants/theme'

export function Sidebar({ bookings, selectedId, decisions, assessments, loadingIds, viewMode, isMobile, onSelect, onViewChange, onClose }) {
  const pending  = bookings.filter(b => !decisions[b.id]).length
  const approved = Object.values(decisions).filter(v => v==='approved').length
  const declined = Object.values(decisions).filter(v => v==='declined').length

  return (
    <aside style={{ width:220, background:'#fff', borderRight:'1px solid #e5e7eb', display:'flex', flexDirection:'column', flexShrink:0, ...(isMobile?{position:'fixed',top:0,left:0,height:'100vh',zIndex:10,boxShadow:'4px 0 16px rgba(0,0,0,0.12)'}:{}) }}>
      <div style={{ padding:'14px 16px', borderBottom:'1px solid #f3f4f6', display:'flex', alignItems:'flex-start', justifyContent:'space-between' }}>
        <div>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:2 }}><Logo size={20}/><span style={{ fontWeight:600, fontSize:13 }}>Operator Hub</span></div>
          <div style={{ fontSize:11, color:'#9ca3af' }}>Booking Risk Queue</div>
        </div>
        {isMobile && <button onClick={onClose} style={{ background:'none', border:'none', fontSize:18, color:'#9ca3af', cursor:'pointer', padding:0, marginTop:2 }}>✕</button>}
      </div>

      <div style={{ padding:'10px 12px', borderBottom:'1px solid #f3f4f6', display:'flex', gap:6 }}>
        {['detail','batch'].map(m => (
          <button key={m} onClick={() => { onViewChange(m); if(isMobile) onClose() }} style={{ flex:1, padding:'6px 0', borderRadius:6, fontSize:11, fontWeight:600, cursor:'pointer', border:'none', background:viewMode===m?'#111827':'#f3f4f6', color:viewMode===m?'#fff':'#6b7280' }}>
            {m==='detail'?'Detail':'Batch'}
          </button>
        ))}
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:1, background:'#f3f4f6', borderBottom:'1px solid #e5e7eb' }}>
        {[['Pending',pending,'#374151'],['OK',approved,'#15803d'],['Declined',declined,'#dc2626']].map(([l,v,c]) => (
          <div key={l} style={{ background:'#fff', padding:'8px 0', textAlign:'center' }}>
            <div style={{ fontSize:16, fontWeight:700, color:c }}>{v}</div>
            <div style={{ fontSize:10, color:'#9ca3af' }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ flex:1, overflowY:'auto', padding:'4px 0' }}>
        <div style={{ padding:'8px 16px 4px', fontSize:10, fontWeight:600, color:'#9ca3af', textTransform:'uppercase', letterSpacing:'0.08em' }}>All bookings ({bookings.length})</div>
        {bookings.map(b => {
          const ba=assessments[b.id], bd=decisions[b.id], active=b.id===selectedId&&viewMode==='detail', loading=loadingIds.has(b.id)
          return (
            <button key={b.id} onClick={() => { onSelect(b); if(isMobile) onClose() }} style={{ width:'100%', textAlign:'left', padding:'10px 16px', display:'flex', gap:10, alignItems:'flex-start', background:active?'#eff6ff':'transparent', borderRight:active?'2px solid #3b82f6':'2px solid transparent', border:'none', cursor:'pointer', position:'relative' }}>
              {b.isNew&&!bd&&<div style={{ position:'absolute', top:8, left:8, width:6, height:6, borderRadius:'50%', background:'#3b82f6' }}/>}
              <Avatar initials={b.guest.initials} color={b.guest.avatarColor} size="sm"/>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:4 }}>
                  <span style={{ fontWeight:500, fontSize:12, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{b.guest.name}</span>
                  {loading&&<span style={{ fontSize:9, color:'#3b82f6', flexShrink:0 }}>•••</span>}
                  {ba&&!bd&&!loading&&<div style={{ width:7, height:7, borderRadius:'50%', background:LEVEL_COLOR[ba.riskLevel], flexShrink:0 }}/>}
                  {bd==='approved'&&<span style={{ fontSize:10, color:'#16a34a', fontWeight:600, flexShrink:0 }}>✓</span>}
                  {bd==='declined'&&<span style={{ fontSize:10, color:'#dc2626', fontWeight:600, flexShrink:0 }}>✗</span>}
                </div>
                <div style={{ fontSize:11, color:'#6b7280', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{b.vehicle.name}</div>
                <div style={{ fontSize:10, color:'#9ca3af' }}>{b.start}–{b.end} · ${b.totalPrice}</div>
              </div>
            </button>
          )
        })}
      </div>
    </aside>
  )
}
