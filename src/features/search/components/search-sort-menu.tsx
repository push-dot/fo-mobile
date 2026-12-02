import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Menu, Text } from '@/shared/components'
import { SEARCH_SORTS, SORT_PREFIX, SEARCH_SORT_MENU_LAYOUT } from '../constants'
import type { SearchSortMenuProps } from '../types'

const SearchSortMenu = ({ sort, onSort }: SearchSortMenuProps) => {
  const label = SEARCH_SORTS.find((s) => s.key === sort)?.label
  if (SEARCH_SORTS.length <= 1)
    return (
      <View style={styles.row}>
        <Text v="c1" weight="600" color="t2">
          {SEARCH_SORTS[0]?.label}
        </Text>
        <Icon name="down" size={SEARCH_SORT_MENU_LAYOUT.downIconSize} color="t2" />
      </View>
    )
  return (
    <Menu accessibilityLabel={`${SORT_PREFIX}${label}`} actions={SEARCH_SORTS.map((s) => ({ key: s.key, label: s.label, selected: s.key === sort, onPress: () => onSort(s.key) }))}>
      <View style={[styles.row, styles.trigger]}>
        <Text v="c1" weight="600" color="t2">
          {label}
        </Text>
        <Icon name="down" size={SEARCH_SORT_MENU_LAYOUT.downIconSize} color="t2" />
      </View>
    </Menu>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[1] },
  trigger: { minHeight: SEARCH_SORT_MENU_LAYOUT.triggerMinHeight },
}))

export default SearchSortMenu
