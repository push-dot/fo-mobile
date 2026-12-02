import { useEffect, useState } from 'react'
import { Animated, Easing } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import Svg, { Circle, Path } from 'react-native-svg'
import { useColors } from '@/theme'
import { SPINNER, SPINNER_ARC } from './constants'
import { useReduceMotion } from '@/shared/hooks/use-reduce-motion'
import type { SpinnerProps } from './types'

const Spinner = ({ size = SPINNER.size, color = 'acText' }: SpinnerProps) => {
  const stroke = useColors()[color]
  const still = useReduceMotion()
  const [turn] = useState(() => new Animated.Value(0))
  useEffect(() => {
    if (still) return
    const loop = Animated.loop(Animated.timing(turn, { toValue: 1, duration: SPINNER.turnMs, easing: Easing.linear, useNativeDriver: true }))
    loop.start()
    return () => loop.stop()
  }, [turn, still])
  const spin = { transform: [{ rotate: turn.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }] }
  return (
    <Animated.View style={[styles.box(size), spin]}>
      <Svg width={size} height={size} viewBox={`0 0 ${SPINNER.box} ${SPINNER.box}`}>
        <Circle cx={SPINNER.box / 2} cy={SPINNER.box / 2} r={SPINNER.radius} fill="none" stroke={stroke} strokeOpacity={SPINNER.trackOpacity} strokeWidth={SPINNER.stroke} />
        <Path d={SPINNER_ARC} fill="none" stroke={stroke} strokeWidth={SPINNER.stroke} strokeLinecap="round" />
      </Svg>
    </Animated.View>
  )
}

const styles = StyleSheet.create(() => ({
  box: (size: number) => ({ width: size, height: size }),
}))

export default Spinner
