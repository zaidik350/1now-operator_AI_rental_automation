export function Pill({ ok, label }) {
  return (
    <span style={{ display:'inline-flex', alignItems:'center', gap:4, fontSize:11, padding:'2px 8px', borderRadius:12, border:`1px solid ${ok?'#bbf7d0':'#e5e7eb'}`, background:ok?'#f0fdf4':'#f9fafb', color:ok?'#15803d':'#9ca3af' }}>
      {ok ? '✓' : '○'} {label}
    </span>
  )
}
