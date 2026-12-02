import { useEffect, useState } from 'react'
import { Animated, Easing } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import Svg, { Circle } from 'react-native-svg'
import { useColors } from '@/theme'
import { LOADING_INDICATOR, LOADING_INDICATOR_CIRC, LOADING_INDICATOR_RADIUS } from './constants'
import { useReduceMotion } from '@/shared/hooks/use-reduce-motion'

const LoadingIndicator = () => {
  const c = useColors()
  const still = useReduceMotion()
  const [turn] = useState(() => new Animated.Value(0))
  useEffect(() => {
    if (still) return
    const loop = Animated.loop(Animated.timing(turn, { toValue: 1, duration: LOADING_INDICATOR.turnMs, easing: Easing.linear, useNativeDriver: true }))
    loop.start()
    return () => loop.stop()
  }, [turn, still])
  const spin = { transform: [{ rotate: turn.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }] }
  return (
    <Animated.View style={[styles.box, spin]}>
      <Svg width={LOADING_INDICATOR.size} height={LOADING_INDICATOR.size} viewBox={`0 0 ${LOADING_INDICATOR.size} ${LOADING_INDICATOR.size}`}>
        <Circle cx={LOADING_INDICATOR.size / 2} cy={LOADING_INDICATOR.size / 2} r={LOADING_INDICATOR_RADIUS} stroke={c.fill2} strokeWidth={LOADING_INDICATOR.stroke} fill="none" />
        <Circle
          cx={LOADING_INDICATOR.size / 2}
          cy={LOADING_INDICATOR.size / 2}
          r={LOADING_INDICATOR_RADIUS}
          stroke={c.ac}
          strokeWidth={LOADING_INDICATOR.stroke}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={`${LOADING_INDICATOR_CIRC * LOADING_INDICATOR.arc} ${LOADING_INDICATOR_CIRC}`}
          transform={`rotate(-90 ${LOADING_INDICATOR.size / 2} ${LOADING_INDICATOR.size / 2})`}
        />
      </Svg>
    </Animated.View>
  )
}

const styles = StyleSheet.create(() => ({
  box: { width: LOADING_INDICATOR.size, height: LOADING_INDICATOR.size },
}))

export default LoadingIndicator
