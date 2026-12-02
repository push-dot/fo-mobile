import { router } from 'expo-router'
import { useEffect, useRef } from 'react'
import { CHOICE_HANDOFF_MS } from '@/shared/navigation'
import type { ChoiceRun } from './types'

export const useChoiceHandoff = (onDismiss: (() => void) | undefined): ChoiceRun => {
  const picked = useRef(false)
  useEffect(
    () => () => {
      if (!picked.current) onDismiss?.()
    },
    [onDismiss],
  )
  return (onPress) => {
    if (picked.current) return
    picked.current = true
    router.back()
    setTimeout(onPress, CHOICE_HANDOFF_MS)
  }
}
