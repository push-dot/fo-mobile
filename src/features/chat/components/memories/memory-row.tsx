import { useState } from 'react'
import { Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { ago } from '../../utils/ago'
import { MEMORIES_COPY, MEMORY_ROW_LAYOUT } from '../../constants'
import type { MemoryRowProps } from '../../types'

const MemoryRow = ({ memory, onPress }: MemoryRowProps) => {
  const [now] = useState(Date.now)
  return (
  <Pressable accessibilityRole="button" accessibilityHint={MEMORIES_COPY.editHint} onPress={onPress} style={styles.row}>
    <Text v="b1">{memory.text}</Text>
    <Text v="c1" color="t3">
      {ago(memory.updatedAt, now)}
    </Text>
  </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: { minHeight: MEMORY_ROW_LAYOUT.rowMinHeight, paddingVertical: theme.spacing[3], gap: theme.spacing[1], justifyContent: 'center' },
}))

export default MemoryRow
