import { brandColor } from '@push/shared'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { onAccent } from '@/theme'
import { LOGO_RADIUS, LOGO_LAYOUT } from '../constants'
import type { LogoProps } from '../types'

const Logo = ({ name, size = LOGO_LAYOUT.defaultSize, mono }: LogoProps) => (
  <View style={styles.box(size, mono ? undefined : brandColor(name))}>
    <Text v={size >= LOGO_LAYOUT.textV ? 'h2' : 'h3'} weight="800" style={mono ? styles.initialMono : styles.initial}>
      {[...name][0]}
    </Text>
  </View>
)

const styles = StyleSheet.create((theme) => ({
  box: (size: number, brand?: string) => ({
    width: size,
    height: size,
    borderRadius: LOGO_RADIUS[size] ?? theme.radius.sm,
    backgroundColor: brand ?? theme.colors.t1,
    alignItems: 'center',
    justifyContent: 'center',
  }),
  initial: { color: onAccent },
  initialMono: { color: theme.colors.bg },
}))

export default Logo
