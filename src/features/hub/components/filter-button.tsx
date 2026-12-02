import { Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { FILTER_BUTTON_HEIGHT, FILTER_LABEL, FILTER_BUTTON_LAYOUT } from '../constants'
import type { FilterButtonProps } from '../types'

const FilterButton = ({ onPress }: FilterButtonProps) => (
  <Pressable accessibilityRole="button" accessibilityLabel={FILTER_LABEL} onPress={onPress} hitSlop={FILTER_BUTTON_LAYOUT.pressableHitSlop} style={styles.button}>
    <Icon name="filter" size={FILTER_BUTTON_LAYOUT.filterIconSize} />
    <Text v="c1" weight="600">
      {FILTER_LABEL}
    </Text>
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  button: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[1], height: FILTER_BUTTON_HEIGHT },
}))

export default FilterButton
