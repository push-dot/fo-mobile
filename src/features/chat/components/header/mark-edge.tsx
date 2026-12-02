import { useContext, useEffect, useRef } from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import type { Host, MarkEdgeProps } from '../../types'
import { FindPaint } from '../../hooks'

const MarkEdge = ({ markKey, side }: MarkEdgeProps) => {
  const paint = useContext(FindPaint)
  const ref = useRef<Host>(null)
  useEffect(() => {
    paint?.enlist(markKey, side, ref)
    return () => paint?.drop(markKey)
  }, [paint, markKey, side])
  return <View ref={ref} collapsable={false} style={styles.zero} />
}

const styles = StyleSheet.create({
  zero: { width: 0, height: 0 },
})

export default MarkEdge
