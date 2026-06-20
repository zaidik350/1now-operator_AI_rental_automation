import { useState, useEffect } from 'react'
import { loadDecisions, DECISIONS_KEY } from '../../utils/storage'

const DECISION_COPY = {
  approved: {
    icon: '✓',
    iconBg: '#f0fdf4',
    iconBorder: '#bbf7d0',
    title: 'Booking approved!',
    message: 'Great news — your rental request has been approved. We will send you pickup details shortly.',
    titleColor: '#15803d',
  },
  declined: {
    icon: '✗',
    iconBg: '#fef2f2',
    iconBorder: '#fecaca',
    title: 'Request declined',
    message: 'Unfortunately, we are unable to approve this rental request at this time. Please contact us if you have questions.',
    titleColor: '#dc2626',
  },
}

export function SuccessScreen({ bookingId, onNewBooking }) {
  const [decision, setDecision] = useState(null)

  useEffect(() => {
    function check() {
      const all = loadDecisions()
      if (all?.[bookingId]) setDecision(all[bookingId])
    }

    check()
    const interval = setInterval(check, 3000)
    function onStorage(e) {
      if (e.key === DECISIONS_KEY || e.key === null) check()
    }
    window.addEventListener('storage', onStorage)
    return () => {
      clearInterval(interval)
      window.removeEventListener('storage', onStorage)
    }
  }, [bookingId])

  const decided = decision && DECISION_COPY[decision]
  const pending = !decided

  return (
    <div style={{ minHeight:'100vh', background:'#f9fafb', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', fontFamily:'system-ui,sans-serif', padding:24 }}>
      <div style={{ width:'100%', maxWidth:440, background:'#fff', borderRadius:16, border:'1px solid #e5e7eb', padding:'40px 32px', textAlign:'center' }}>
        <div style={{
          width:64, height:64, borderRadius:'50%',
          background: decided ? decided.iconBg : '#f0fdf4',
          border: `2px solid ${decided ? decided.iconBorder : '#bbf7d0'}`,
          display:'flex', alignItems:'center', justifyContent:'center', fontSize:28,
          margin:'0 auto 20px',
          color: decided?.titleColor,
        }}>
          {decided ? decided.icon : '✓'}
        </div>

        <h2 style={{ margin:'0 0 8px', fontSize:20, fontWeight:700, color: decided?.titleColor }}>
          {decided ? decided.title : 'Request registered'}
        </h2>

        <p style={{ color:'#6b7280', fontSize:13, margin:'0 0 20px', lineHeight:1.6 }}>
          {decided ? decided.message : 'Your rental request has been registered. We will review it and let you know our decision shortly.'}
        </p>

        {pending && (
          <p style={{ color:'#9ca3af', fontSize:12, margin:'-12px 0 20px', lineHeight:1.5 }}>
            Waiting for operator decision…
          </p>
        )}

        <div style={{ background:'#f9fafb', border:'1px solid #e5e7eb', borderRadius:8, padding:'10px 14px', marginBottom:24, fontSize:12, color:'#374151' }}>
          Booking ID: <span style={{ fontFamily:'monospace', fontWeight:700 }}>{bookingId}</span>
        </div>

        <button onClick={onNewBooking} style={{ width:'100%', background:'#000', color:'#fff', border:'none', padding:10, borderRadius:8, fontSize:13, fontWeight:600, cursor:'pointer' }}>
          Book another vehicle
        </button>
      </div>
    </div>
  )
}
