import { Logo } from '../ui/Logo'

export function TopBar({ title, viewMode, onViewChange, onMenuToggle }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 16px', background:'#fff', borderBottom:'1px solid #e5e7eb', position:'sticky', top:0, zIndex:8 }}>
      <button onClick={onMenuToggle} style={{ background:'none', border:'1px solid #e5e7eb', borderRadius:6, width:32, height:32, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, fontSize:14, color:'#374151' }}>☰</button>
      <div style={{ display:'flex', alignItems:'center', gap:8 }}><Logo size={18}/><span style={{ fontWeight:600, fontSize:13 }}>{title}</span></div>
      <div style={{ marginLeft:'auto', display:'flex', gap:4 }}>
        {['detail','batch'].map(m => (
          <button key={m} onClick={() => onViewChange(m)} style={{ padding:'4px 10px', borderRadius:5, fontSize:11, fontWeight:600, cursor:'pointer', border:'none', background:viewMode===m?'#111827':'#f3f4f6', color:viewMode===m?'#fff':'#6b7280' }}>
            {m==='detail'?'Detail':'Batch'}
          </button>
        ))}
      </div>
    </div>
  )
}
