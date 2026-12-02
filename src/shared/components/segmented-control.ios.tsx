import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { cssShadow, useColors, useThemeMode } from '@/theme'
import Glass from './glass'
import SegmentThumb from './segment-thumb'
import { SEGMENT_INSET, SEGMENT_VARIANT } from './constants'
import Text from './text'
import type { SegmentedControlProps } from './types'
import { useReduceTransparency } from '@/shared/hooks/use-reduce-motion'

const SegmentedControl = <K extends string,>({ items, value, from, onChange, compact, slim }: SegmentedControlProps<K>) => {
  const c = useColors()
  const dark = useThemeMode() === 'dark'
  const plain = useReduceTransparency()
  const variant = SEGMENT_VARIANT[compact ? 'compact' : slim ? 'slim' : 'regular']
  const segment = variant.height - 2 * SEGMENT_INSET
  return (
    <Glass
      interactive
      tint={dark ? c.glass : undefined}
      style={[styles.track(variant.height, variant.width), plain && styles.plain]}
    >
      <View accessibilityRole={variant.group} style={styles.row}>
        <SegmentThumb
          index={items.findIndex((it) => it.key === value)}
          from={from == null ? -1 : items.findIndex((it) => it.key === from)}
          count={items.length}
          inset={SEGMENT_INSET}
          size={segment}
          style={styles.segmentOn(plain)}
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
    </Glass>
  )
}

const styles = StyleSheet.create((theme) => ({
  track: (height: number, width: number | undefined) => ({ height, width, borderRadius: height / 2 }),
  plain: { backgroundColor: theme.colors.fill },
  row: { flex: 1, flexDirection: 'row', padding: SEGMENT_INSET },
  segment: (size: number) => ({ flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: size / 2 }),
  segmentOn: (plain: boolean) => ({
    backgroundColor: plain ? (theme.mode === 'dark' ? theme.colors.fill2 : theme.colors.bg) : theme.colors.fill,
    boxShadow: cssShadow.segment,
  }),
}))

export default SegmentedControl
