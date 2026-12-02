import { Pressable } from 'react-native'
import { Icon, Text } from '@/shared/components'
import { StyleSheet } from 'react-native-unistyles'
import { REGION_ROW, FILTER_ROW_LAYOUT } from '../constants'
import type { FilterRowProps } from '../types'

const FilterRow = ({ label, count, on, check, onPress }: FilterRowProps) => (
  <Pressable accessibilityRole="button" accessibilityState={{ selected: on }} onPress={onPress} style={[styles.row, on && styles.rowOn]}>
    <Text v="b1" weight={on ? '700' : '400'} color="t1" style={styles.label} numberOfLines={1}>
      {label}
    </Text>
    {count ? (
      <Text v="c1" weight={on ? '700' : undefined} color={on ? 't1' : 't3'}>
        {count}
      </Text>
    ) : null}
    {on && check ? <Icon name="check" size={FILTER_ROW_LAYOUT.checkIconSize} color="t1" /> : null}
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], height: REGION_ROW.height, paddingHorizontal: theme.spacing[4], borderRadius: theme.radius.sm },
  rowOn: { backgroundColor: theme.colors.acSoft },
  label: { flex: 1 },
}))

export default FilterRow
