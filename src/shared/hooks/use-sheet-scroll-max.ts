import { useState } from 'react'
import { Platform, useWindowDimensions, type LayoutChangeEvent } from 'react-native'
import { initialWindowMetrics } from 'react-native-safe-area-context'
import { sheetScrollMax } from '@/shared/utils'
import { SHEET_MAX } from '@/shared/components/constants'
import { floatingSheet } from '@/shared/components/sheet-scale'
import { useKeyboardHeight } from './use-keyboard-height'

export const useSheetScrollMax = (cap = SHEET_MAX) => {
  const { height, width } = useWindowDimensions()
  const keyboard = useKeyboardHeight()
  const [sheet, setSheet] = useState(0)
  const [scroll, setScroll] = useState(0)
  const scale = Platform.OS === 'ios' ? (floatingSheet(width, Platform.Version, initialWindowMetrics?.insets.bottom ?? 0, keyboard > 0)?.scale ?? 1) : 1
  return {
    maxHeight: sheetScrollMax(height, initialWindowMetrics?.insets.top ?? 0, keyboard, sheet - scroll, cap, scale),
    onSheetLayout: (e: LayoutChangeEvent) => setSheet(e.nativeEvent.layout.height),
    onScrollLayout: (e: LayoutChangeEvent) => setScroll(e.nativeEvent.layout.height),
  }
}
