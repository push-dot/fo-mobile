import type { ViewProps } from 'react-native'
import type { PropagationEvent } from './types'

export const stopSelectionGrant = (e: PropagationEvent) => {
  e.stopPropagation()
  return false
}

export const noSelectionGrant = { onSelectionChangeShouldSetResponderCapture: stopSelectionGrant } as ViewProps
