import { GlassView } from 'expo-glass-effect'
import { Platform, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { toBoxShadow } from '@/shared/utils'
import { useShadow } from '@/theme'
import { glassAvailable, useGlassSurface, useSheetGlassFill } from '@/shared/hooks/use-glass-surface'
import type { GlassProps } from './types'

const Glass = ({ children, style, surface = 'glass', interactive, tint }: GlassProps) => {
  const boxShadow = toBoxShadow(useShadow().glass)
  const glass = useGlassSurface()
  const sheetFill = useSheetGlassFill()
  if (Platform.OS === 'android') return <View style={[styles.android, style]}>{children}</View>
  if (glass) {
    return (
      <GlassView style={[interactive ? null : styles.shadow(boxShadow), style]} glassEffectStyle="regular" tintColor={tint} isInteractive={interactive}>
        {children}
      </GlassView>
    )
  }
  return <View style={[styles.flat(boxShadow, sheetFill, glassAvailable ? 'bg2' : surface), style]}>{children}</View>
}

const styles = StyleSheet.create((theme) => ({
  android: { backgroundColor: theme.colors.bg2 },
  shadow: (boxShadow: string) => ({ boxShadow }),
  flat: (boxShadow: string, sheetFill: string | null, surface: 'bg2' | 'glass' | 'sheet') => ({ boxShadow, backgroundColor: sheetFill ?? theme.colors[surface] }),
}))

export default Glass
