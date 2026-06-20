export function RiskBar({ score, compact = false }) {
  const color = score <= 33 ? '#16a34a' : score <= 60 ? '#d97706' : '#dc2626'
  return (
    <div style={{ width:'100%', overflow:'hidden' }}>
      {!compact && (
        <div style={{ display:'flex', justifyContent:'space-between', fontSize:10, color:'#9ca3af', marginBottom:6 }}>
          <span>Low risk</span><span>High risk</span>
        </div>
      )}
      <div style={{ height:compact?5:8, background:'#f3f4f6', borderRadius:8, overflow:'hidden' }}>
        <div style={{ height:'100%', borderRadius:8, width:`${score}%`, background:color, transition:'width 0.7s ease' }} />
      </div>
      {!compact && (
        <div style={{ textAlign:'right', fontSize:11, marginTop:4, fontFamily:'monospace', fontWeight:700, color }}>{score}/100</div>
      )}
    </div>
  )
}
