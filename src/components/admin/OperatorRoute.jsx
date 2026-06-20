import { useState, useEffect, useCallback } from 'react'
import { AdminDashboard } from './AdminDashboard'
import { OperatorLogin, isOperatorAuthed } from './OperatorLogin'
import { loadDB, saveDB, KEY } from '../../utils/storage'
import { SEED } from '../../constants/seed'

export function OperatorRoute() {
  const [authed, setAuthed]   = useState(isOperatorAuthed)
  const [bookings, setBooks]  = useState(SEED)
  const [loaded, setLoaded]   = useState(false)

  useEffect(() => {
    const stored = loadDB()
    if (stored && stored.length > 0) setBooks(stored)
    else saveDB(SEED)
    setLoaded(true)
  }, [])

  const mergeFromStorage = useCallback((stored) => {
    setBooks(prev => {
      const ids = new Set(prev.map(b => b.id))
      const fresh = stored.filter(b => !ids.has(b.id))
      return fresh.length ? [...prev, ...fresh] : prev
    })
  }, [])

  useEffect(() => {
    function syncFromStorage() {
      const stored = loadDB()
      if (!stored) return
      mergeFromStorage(stored)
    }

    const interval = setInterval(syncFromStorage, 4000)
    function onStorage(e) {
      if (e.key === KEY || e.key === null) syncFromStorage()
    }
    window.addEventListener('storage', onStorage)
    return () => {
      clearInterval(interval)
      window.removeEventListener('storage', onStorage)
    }
  }, [mergeFromStorage])

  if (!authed) {
    return <OperatorLogin onSuccess={() => setAuthed(true)} />
  }

  if (!loaded) {
    return (
      <div style={{ height:'100vh', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'system-ui,sans-serif', color:'#9ca3af' }}>
        Loading…
      </div>
    )
  }

  return <AdminDashboard bookings={bookings} onNewFromStorage={mergeFromStorage} />
}
