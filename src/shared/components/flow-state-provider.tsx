import { useState } from 'react'
import { FlowStateContext } from '@/shared/hooks/use-flow-state'
import type { FlowStates } from '@/shared/hooks/types'
import type { FlowStateProviderProps } from './types'

const FlowStateProvider = ({ children }: FlowStateProviderProps) => {
  const [states] = useState<FlowStates>(() => new Map())
  return <FlowStateContext.Provider value={states}>{children}</FlowStateContext.Provider>
}

export default FlowStateProvider
