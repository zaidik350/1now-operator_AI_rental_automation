import { useState, useEffect, useRef } from 'react'
import { Sidebar }          from './Sidebar'
import { TopBar }           from './TopBar'
import { DetailView }       from './DetailView'
import { BatchView }        from './BatchView'
import { NewBookingToast }  from './NewBookingToast'
import { useWindowWidth }   from '../../hooks/useWindowWidth'
import { useRiskCheck }     from '../../hooks/useRiskCheck'
import { loadDecisions, saveDecisions } from '../../utils/storage'

export function AdminDashboard({ bookings }) {
  const [selectedId, setSelectedId] = useState(bookings[0]?.id || null)
  const [decisions, setDecisions]   = useState(() => loadDecisions() || {})
  const [viewMode, setViewMode]     = useState('detail')
  const [toast, setToast]           = useState(null)

  const windowWidth = useWindowWidth()
  const isMobile     = windowWidth < 700
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile)

  const { assessments, loadingIds, runCheck } = useRiskCheck()
  const prevLen = useRef(bookings.length)

  const sel = bookings.find(b => b.id === selectedId) || null

  // Collapse sidebar automatically when crossing the mobile breakpoint
  useEffect(() => { setSidebarOpen(!isMobile) }, [isMobile])

  // Detect new bookings arriving via props (same-tab submission)
  useEffect(() => {
    if (bookings.length > prevLen.current) {
      const newest = bookings[bookings.length - 1]
      setToast({ count: bookings.length - prevLen.current, id: newest.id })
      const t = setTimeout(() => setToast(null), 6000)
      prevLen.current = bookings.length
      setSelectedId(newest.id)
      return () => clearTimeout(t)
    }
  }, [bookings.length])

  // Auto-run risk check for the selected booking
  useEffect(() => {
    if (sel && !assessments[sel.id] && !loadingIds.has(sel.id)) runCheck(sel)
  }, [sel?.id])

  // Auto-run risk checks for everyone when entering batch view
  useEffect(() => {
    if (viewMode === 'batch') {
      bookings.forEach(b => { if (!assessments[b.id] && !loadingIds.has(b.id)) runCheck(b) })
    }
  }, [viewMode])

  const decide = (id, action) => {
    setDecisions(p => {
      const next = { ...p, [id]: action }
      saveDecisions(next)
      return next
    })
  }

  return (
    <div style={{ display:'flex', height:'100vh', background:'#f9fafb', fontFamily:'system-ui,sans-serif', fontSize:13, color:'#111827', overflow:'hidden', position:'relative' }}>

      <NewBookingToast
        toast={toast}
        onView={() => { if (toast) setSelectedId(toast.id); setViewMode('detail'); setToast(null) }}
        onDismiss={() => setToast(null)}
      />

      {isMobile && sidebarOpen && <div onClick={() => setSidebarOpen(false)} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.35)', zIndex:9 }} />}

      {sidebarOpen && (
        <Sidebar
          bookings={bookings}
          selectedId={selectedId}
          decisions={decisions}
          assessments={assessments}
          loadingIds={loadingIds}
          viewMode={viewMode}
          isMobile={isMobile}
          onSelect={(b) => { setSelectedId(b.id); setViewMode('detail') }}
          onViewChange={setViewMode}
          onClose={() => setSidebarOpen(false)}
        />
      )}

      <main style={{ flex:1, overflowY:'auto', minWidth:0 }}>
        <TopBar
          title={viewMode === 'batch' ? 'Batch Review' : (sel?.vehicle.name || 'Operator Hub')}
          viewMode={viewMode}
          onViewChange={setViewMode}
          onMenuToggle={() => setSidebarOpen(s => !s)}
        />

        {!sel && <div style={{ textAlign:'center', padding:'60px 20px', color:'#9ca3af', fontSize:13 }}>No bookings yet. Submit one from the customer page.</div>}

        {viewMode === 'batch' && sel && (
          <BatchView bookings={bookings} assessments={assessments} loadingIds={loadingIds} decisions={decisions} onDecide={decide} />
        )}

        {viewMode === 'detail' && sel && (
          <DetailView
            booking={sel}
            assessment={assessments[sel.id]}
            decision={decisions[sel.id]}
            isLoading={loadingIds.has(sel.id)}
            windowWidth={windowWidth}
            onDecide={(action) => decide(sel.id, action)}
            onRerun={() => runCheck(sel, { force: true })}
          />
        )}
      </main>
    </div>
  )
}
