export function NewBookingToast({ toast, onView, onDismiss }) {
  if (!toast) return null
  return (
    <div style={{ position:'fixed', top:16, left:'50%', transform:'translateX(-50%)', zIndex:100, background:'#111827', color:'#fff', borderRadius:10, padding:'12px 18px', fontSize:13, fontWeight:500, display:'flex', alignItems:'center', gap:10, boxShadow:'0 4px 20px rgba(0,0,0,0.3)', whiteSpace:'nowrap' }}>
      <span>🔔</span>
      <span>{toast.count} new booking{toast.count>1?'s':''} received</span>
      <button onClick={onView} style={{ background:'#3b82f6', border:'none', color:'#fff', padding:'4px 10px', borderRadius:6, fontSize:12, fontWeight:600, cursor:'pointer', marginLeft:4 }}>View</button>
      <button onClick={onDismiss} style={{ background:'none', border:'none', color:'#9ca3af', cursor:'pointer', fontSize:16, padding:'0 2px' }}>✕</button>
    </div>
  )
}
