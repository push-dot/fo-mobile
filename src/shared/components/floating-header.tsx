import { LinearGradient } from 'expo-linear-gradient'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { useColors } from '@/theme'
import type { FloatingHeaderProps } from './types'
import { FLOATING_HEADER } from './constants'

const FloatingHeader = ({ scrolled, onHeight, children }: FloatingHeaderProps) => {
  const c = useColors()
  return (
    <View style={styles.header} onLayout={(e) => onHeight(e.nativeEvent.layout.height)}>
      {scrolled ? <LinearGradient pointerEvents="none" colors={[`${c.bg}F2`, `${c.bg}F2`, `${c.bg}00`]} locations={FLOATING_HEADER.fade} style={styles.fade} /> : null}
      {children}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  header: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: FLOATING_HEADER.zIndex },
  fade: { position: 'absolute', top: 0, left: 0, right: 0, bottom: -theme.spacing[3] },
}))

export default FloatingHeader
