import { Platform, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import type { HeaderLampProps } from '../../types'
import { HEADER_LAMP_GLOW, HEADER_LAMP_LAYOUT } from '../../constants'

const HeaderLamp = ({ light }: HeaderLampProps) => {
  if (light === 'none') return null
  return (
    <View pointerEvents="none" style={styles.ring}>
      <View style={styles.lamp(light === 'new')} />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  ring: { position: 'absolute', top: HEADER_LAMP_LAYOUT.ringTop, right: HEADER_LAMP_LAYOUT.ringRight, width: HEADER_LAMP_LAYOUT.ringWidth, height: HEADER_LAMP_LAYOUT.ringHeight, borderRadius: theme.radius.pill, backgroundColor: theme.colors.bg, alignItems: 'center', justifyContent: 'center' },
  lamp: (fresh: boolean) => {
    const color = fresh ? theme.colors.green : theme.colors.red
    return {
      width: HEADER_LAMP_LAYOUT.lampWidth,
      height: HEADER_LAMP_LAYOUT.lampHeight,
      borderRadius: theme.radius.pill,
      backgroundColor: color,
      ...(Platform.OS === 'ios' ? { shadowColor: color, shadowOpacity: 1, shadowRadius: HEADER_LAMP_LAYOUT.lampShadowRadius, shadowOffset: { width: 0, height: 0 } } : { boxShadow: HEADER_LAMP_GLOW(color) }),
    }
  },
}))

export default HeaderLamp
