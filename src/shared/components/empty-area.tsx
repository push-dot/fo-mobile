import { useEffect, useRef, useState, type ComponentRef, type ReactNode } from 'react'
import { View, type StyleProp, type ViewStyle } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { emptyAreaPadding } from './empty-note-style'

const SETTLE_MS = 150

const EmptyArea = ({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) => {
  const ref = useRef<ComponentRef<typeof View>>(null)
  const [top, setTop] = useState<number | null>(null)
  const measure = () => ref.current?.measureInWindow((_x, y) => setTop(emptyAreaPadding(y)))
  useEffect(() => {
    const frame = requestAnimationFrame(measure)
    const settle = setTimeout(measure, SETTLE_MS)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(settle)
    }
  }, [])
  return (
    <View ref={ref} onLayout={measure} style={[styles.area(top), style]}>
      {children}
    </View>
  )
}

const styles = StyleSheet.create(() => ({
  area: (top: number | null) => ({ flex: 1, paddingTop: top ?? 0, opacity: top == null ? 0 : 1 }),
}))

export default EmptyArea
