import { Platform, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { useColors, useThemeMode } from '@/theme'
import Glass from './glass'
import type { GlassFieldProps } from './types'

const GlassField = ({ children, style }: GlassFieldProps) => {
  const c = useColors()
  const dark = useThemeMode() === 'dark'
  if (Platform.OS !== 'ios') return <View style={[styles.plain, style]}>{children}</View>
  return (
    <Glass tint={dark ? c.glass : undefined} style={style}>
      {children}
    </Glass>
  )
}

const styles = StyleSheet.create((theme) => ({
  plain: { backgroundColor: theme.colors.fill },
}))

export default GlassField
