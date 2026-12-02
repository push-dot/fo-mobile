import { createContext, useContext } from 'react'
import { FLOW_STATE_MISSING } from './constants'
import type { FlowStates } from './types'

export const FlowStateContext = createContext<FlowStates | null>(null)

export const useFlowState = <T>(key: string, init: () => T): T => {
  const states = useContext(FlowStateContext)
  if (!states) throw new Error(FLOW_STATE_MISSING)
  if (!states.has(key)) states.set(key, init())
  return states.get(key) as T
}
