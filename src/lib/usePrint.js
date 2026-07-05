import { useCallback } from 'react'

/**
 * Opens the report (if a setter is provided) and prints on the next frames,
 * giving React + Recharts time to lay the report out before the snapshot.
 */
export function usePrint(openReport) {
  return useCallback(() => {
    if (openReport) openReport()
    requestAnimationFrame(() => {
      requestAnimationFrame(() => window.print())
    })
  }, [openReport])
}
