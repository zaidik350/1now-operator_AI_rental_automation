import { useState, useCallback, useRef } from 'react'
import { runAICheck } from '../utils/ai'
import { loadAssessments, saveAssessments } from '../utils/storage'

export function useRiskCheck() {
  const [assessments, setAssessments] = useState(() => loadAssessments() || {})
  const [loadingIds, setLoadingIds]   = useState(new Set())

  const loadingRef     = useRef(new Set())
  const assessmentsRef = useRef(loadAssessments() || {})

  const runCheck = useCallback(async (booking, { force = false } = {}) => {
    if (loadingRef.current.has(booking.id)) return
    if (!force && assessmentsRef.current[booking.id]) return

    loadingRef.current.add(booking.id)
    setLoadingIds(new Set(loadingRef.current))

    try {
      const result = await runAICheck(booking)
      assessmentsRef.current = { ...assessmentsRef.current, [booking.id]: result }
      setAssessments({ ...assessmentsRef.current })
      saveAssessments(assessmentsRef.current)
    } catch (e) {
      console.error('Risk check failed:', e)
    } finally {
      loadingRef.current.delete(booking.id)
      setLoadingIds(new Set(loadingRef.current))
    }
  }, [])

  return { assessments, loadingIds, runCheck }
}
