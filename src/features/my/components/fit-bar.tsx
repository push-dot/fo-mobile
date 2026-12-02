import { Animated, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { useGrow } from '@/shared/hooks/use-grow'
import { PERCENT, FIT_BAR_LAYOUT } from '../constants'
import type { FitBarProps } from '../types'

const FitBar = ({ pct, low, delay }: FitBarProps) => {
  const grow = useGrow(delay)
  const fillWidth = { width: grow.interpolate({ inputRange: [0, 1], outputRange: ['0%', `${Math.min(PERCENT, pct)}%`] }) }
  return (
    <View style={styles.track}>
      <Animated.View style={[styles.fill, low && styles.fillLow, fillWidth]} />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  track: { flex: 1, height: FIT_BAR_LAYOUT.trackHeight, borderRadius: FIT_BAR_LAYOUT.trackBorderRadius, backgroundColor: theme.colors.fill2, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: FIT_BAR_LAYOUT.fillBorderRadius, backgroundColor: theme.colors.ac },
  fillLow: { backgroundColor: theme.colors.orange },
}))

export default FitBar
