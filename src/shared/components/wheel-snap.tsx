import { useEffect, useRef, type ComponentRef } from 'react'
import { ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { WHEEL_HEIGHT, WHEEL_ROW, WHEEL_SNAP_PAD } from './constants'
import Text from './text'
import type { WheelPickerProps } from './types'

const WheelSnap = ({ items, value, onChange, accessibilityLabel }: WheelPickerProps) => {
  const ref = useRef<ComponentRef<typeof ScrollView>>(null)
  const index = Math.max(0, items.findIndex((it) => it.key === value))
  useEffect(() => ref.current?.scrollTo({ y: index * WHEEL_ROW, animated: false }), [index, items])
  return (
    <View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ text: items[index]?.label }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={(e) => {
        const next = items[index + (e.nativeEvent.actionName === 'increment' ? 1 : -1)]
        if (next) onChange(next.key)
      }}
      style={styles.wheel}
    >
      <ScrollView
        ref={ref}
        showsVerticalScrollIndicator={false}
        snapToInterval={WHEEL_ROW}
        decelerationRate="fast"
        nestedScrollEnabled
        contentContainerStyle={styles.content}
        onMomentumScrollEnd={(e) => {
          const next = items[Math.min(items.length - 1, Math.max(0, Math.round(e.nativeEvent.contentOffset.y / WHEEL_ROW)))]
          if (next && next.key !== value) onChange(next.key)
        }}
      >
        {items.map((it) => (
          <View key={it.key} style={styles.row}>
            <Text v="b1" weight={it.key === value ? '600' : '400'} color={it.key === value ? 't1' : 't3'}>
              {it.label}
            </Text>
          </View>
        ))}
      </ScrollView>
      <View pointerEvents="none" style={styles.frame} />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  wheel: { flex: 1, height: WHEEL_HEIGHT.columns },
  content: { paddingVertical: WHEEL_SNAP_PAD },
  row: { height: WHEEL_ROW, justifyContent: 'center', alignItems: 'center' },
  frame: { position: 'absolute', left: 0, right: 0, top: WHEEL_SNAP_PAD, height: WHEEL_ROW, borderTopWidth: 1, borderBottomWidth: 1, borderColor: theme.colors.ac },
}))

export default WheelSnap
