import { useEffect, useState } from 'react'
import { settleMs } from '@/shared/components/mascot/motion'
import type { MascotState } from '@/shared/components/mascot/types'

export const useSettledState = (state: MascotState) => {
  const [shown, setShown] = useState(state)
  const wait = settleMs(shown, state)
  useEffect(() => {
    if (shown === state) return
    const timer = setTimeout(() => setShown(state), wait)
    return () => clearTimeout(timer)
  }, [shown, state, wait])
  return wait ? shown : state
}
