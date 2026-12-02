import { useEffect, useState } from 'react'
import { Animated, Easing } from 'react-native'
import { GROW_MS } from '@/shared/components/constants'
import { useReduceMotion } from './use-reduce-motion'
import { GROW_EASE } from './constants'

export const useGrow = (delay = 0) => {
  const reduce = useReduceMotion()
  const grow = useState(() => new Animated.Value(reduce ? 1 : 0))[0]
  useEffect(() => {
    const anim = Animated.timing(grow, { toValue: 1, duration: reduce ? 0 : GROW_MS, delay, easing: Easing.bezier(...GROW_EASE), useNativeDriver: false })
    anim.start()
    return () => anim.stop()
  }, [grow, reduce, delay])
  return grow
}
