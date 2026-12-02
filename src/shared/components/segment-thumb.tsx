import { useEffect, useRef, useState } from 'react'
import { Animated, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import type { SegmentThumbProps } from './types'
import { SEGMENT_SPRING } from './constants'

const SegmentThumb = ({
  index,
  from = -1,
  count,
  inset,
  size,
  style,
}: SegmentThumbProps) => {
  const [width, setWidth] = useState(0)
  const [x] = useState(() => new Animated.Value(0))
  const placed = useRef(false)
  const step = count > 0 ? width / count : 0
  useEffect(() => {
    if (!step || index < 0) return
    if (!placed.current) {
      placed.current = true
      x.setValue((from >= 0 ? from : index) * step)
      if (from < 0 || from === index) return
    }
    Animated.spring(x, { toValue: index * step, useNativeDriver: true, speed: SEGMENT_SPRING.speed, bounciness: SEGMENT_SPRING.bounciness }).start()
  }, [x, index, from, step])
  return (
    <View pointerEvents="none" style={styles.layer(inset)} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      {step && index >= 0 ? <Animated.View style={[styles.thumb(step, size), style, { transform: [{ translateX: x }] }]} /> : null}
    </View>
  )
}

const styles = StyleSheet.create(() => ({
  layer: (inset: number) => ({ position: 'absolute', top: inset, bottom: inset, left: inset, right: inset }),
  thumb: (width: number, size: number) => ({ width, height: size, borderRadius: size / 2 }),
}))

export default SegmentThumb
