import { useState } from 'react'
import { BatchRow } from './BatchRow'

export function BatchView({ bookings, assessments, loadingIds, decisions, onDecide }) {
  const [expandedId, setExpandedId] = useState(null)

  return (
    <div style={{ padding:'20px 16px' }}>
      <div style={{ marginBottom:16 }}>
        <h1 style={{ margin:'0 0 4px', fontSize:16, fontWeight:600 }}>Batch Review</h1>
        <div style={{ fontSize:12, color:'#6b7280' }}>All risk checks run automatically — click any row to see AI reasoning.</div>
      </div>
      <div style={{ overflowX:'auto', WebkitOverflowScrolling:'touch' }}>
        <div style={{ minWidth:700 }}>
          <div style={{ display:'grid', gridTemplateColumns:'2fr 2fr 1fr 110px 90px 150px 28px', gap:10, padding:'6px 14px', fontSize:10, fontWeight:600, color:'#9ca3af', textTransform:'uppercase', letterSpacing:'0.06em' }}>
            {['Guest','Vehicle','Price','Risk','Verdict','Action',''].map((h,i) => <span key={i} style={{ textAlign:'center' }}>{h}</span>)}
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            {bookings.map(b => (
              <BatchRow
                key={b.id}
                booking={b}
                assessment={assessments[b.id]}
                decision={decisions[b.id]}
                isLoading={loadingIds.has(b.id)}
                isExpanded={expandedId===b.id}
                onToggleExpand={() => setExpandedId(expandedId===b.id ? null : b.id)}
                onDecide={(action) => onDecide(b.id, action)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
