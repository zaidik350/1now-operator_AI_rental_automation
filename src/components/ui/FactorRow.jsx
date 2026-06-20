const S = {
  positive: { icon:'✓', bg:'#f0fdf4', color:'#15803d' },
  negative:  { icon:'✗', bg:'#fef2f2', color:'#dc2626' },
  neutral:   { icon:'·', bg:'#f9fafb', color:'#6b7280' },
}

export function FactorRow({ factor }) {
  const s = S[factor.type] || S.neutral
  return (
    <div style={{ display:'flex', gap:10, padding:'10px 12px', borderRadius:8, background:s.bg }}>
      <span style={{ fontWeight:700, fontSize:12, color:s.color, flexShrink:0, marginTop:1 }}>{s.icon}</span>
      <div>
        <div style={{ fontSize:12, fontWeight:600, color:s.color }}>{factor.label}</div>
        <div style={{ fontSize:11, color:'#6b7280', marginTop:2 }}>{factor.detail}</div>
      </div>
    </div>
  )
}
