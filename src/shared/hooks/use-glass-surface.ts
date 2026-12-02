import { isGlassEffectAPIAvailable } from 'expo-glass-effect'
import { useContext } from 'react'
import { Platform } from 'react-native'
import { useColors, useThemeMode, type Colors } from '@/theme'
import { SheetSurface } from '@/shared/components/sheet-surface'
import { useReduceTransparency } from './use-reduce-motion'

export const glassAvailable = Platform.OS === 'ios' && isGlassEffectAPIAvailable()

export const useGlassSurface = () => {
  const reduce = useReduceTransparency()
  const inSheet = useContext(SheetSurface)
  return glassAvailable && !reduce && !inSheet
}

export const sheetGlassFill = (inSheet: boolean, dark: boolean, c: Pick<Colors, 'bg' | 'glass'>) => (inSheet ? (dark ? c.glass : c.bg) : null)

export const useSheetGlassFill = () => sheetGlassFill(useContext(SheetSurface), useThemeMode() === 'dark', useColors())
