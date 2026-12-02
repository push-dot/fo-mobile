import { useEffect, useState } from 'react'
import { Animated, Easing } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { useReduceMotion } from '@/shared/hooks/use-reduce-motion'
import { TAB_FADE_MS } from './constants'
import type { TabFadeProps } from './types'

const TabFade = ({ children }: TabFadeProps) => {
  const reduce = useReduceMotion()
  const [opacity] = useState(() => new Animated.Value(reduce ? 1 : 0))
  useEffect(() => {
    Animated.timing(opacity, { toValue: 1, duration: TAB_FADE_MS, easing: Easing.out(Easing.quad), useNativeDriver: true }).start()
  }, [opacity])
  return <Animated.View style={[styles.fill, { opacity }]}>{children}</Animated.View>
}

const styles = StyleSheet.create(() => ({
  fill: { flex: 1 },
}))

export default TabFade
