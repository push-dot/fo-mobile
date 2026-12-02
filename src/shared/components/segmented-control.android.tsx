import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { cssShadow } from '@/theme'
import { SEGMENT_INSET, SEGMENT_VARIANT } from './constants'
import SegmentThumb from './segment-thumb'
import Text from './text'
import type { SegmentedControlProps } from './types'

const SegmentedControl = <K extends string,>({ items, value, from, onChange, compact }: SegmentedControlProps<K>) => {
  const variant = SEGMENT_VARIANT[compact ? 'compact' : 'regular']
  const segment = variant.height - 2 * SEGMENT_INSET
  return (
    <View
      accessibilityRole={variant.group}
      style={styles.track(variant.height, variant.width)}
    >
      <SegmentThumb
        index={items.findIndex((it) => it.key === value)}
        from={from == null ? -1 : items.findIndex((it) => it.key === from)}
        count={items.length}
        inset={SEGMENT_INSET}
        size={segment}
        style={styles.segmentOn}
      />
      {items.map((it) => {
        const on = it.key === value
        return (
          <Pressable
            key={it.key}
            accessibilityRole={variant.item}
            accessibilityState={variant.state(on)}
            hitSlop={{ top: SEGMENT_INSET, bottom: SEGMENT_INSET }}
            onPress={() => onChange(it.key)}
            style={styles.segment(segment)}
          >
            <Text v="segLabel" color={on ? 't1' : 't3'} numberOfLines={1}>
              {it.label}
            </Text>
          </Pressable>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  track: (height: number, width: number | undefined) => ({ height, width, borderRadius: height / 2, backgroundColor: theme.colors.fill, flexDirection: 'row', padding: SEGMENT_INSET }),
  segment: (size: number) => ({ flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: size / 2 }),
  segmentOn: { backgroundColor: theme.mode === 'dark' ? theme.colors.fill2 : theme.colors.bg, boxShadow: cssShadow.segment },
}))

export default SegmentedControl
