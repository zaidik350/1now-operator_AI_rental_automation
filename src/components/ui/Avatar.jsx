export function Avatar({ initials, color, size = 'md' }) {
  const d = size === 'sm' ? 30 : size === 'lg' ? 48 : 40
  return (
    <div style={{ width:d, height:d, borderRadius:'50%', background:color||'#9ca3af', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:600, fontSize:d*0.33, flexShrink:0 }}>
      {initials}
    </div>
  )
}
