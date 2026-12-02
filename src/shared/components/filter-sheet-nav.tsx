import { PlatformColor, Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { FILTER_NAV, FILTER_RESET_SLOP, RESET_LABEL } from './constants'
import Text from './text'
import type { FilterSheetNavProps } from './types'

const FilterSheetNav = ({ title, onReset }: FilterSheetNavProps) => (
  <View style={styles.nav}>
    <View style={styles.spacer} />
    <Text v="h3" weight="600" accessibilityRole="header" style={styles.title}>
      {title}
    </Text>
    <Pressable accessibilityRole="button" onPress={onReset} hitSlop={FILTER_RESET_SLOP} style={styles.reset}>
      <Text v="h3" weight="400" style={styles.resetLabel}>
        {RESET_LABEL}
      </Text>
    </Pressable>
  </View>
)

const styles = StyleSheet.create(() => ({
  nav: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: FILTER_NAV.height },
  spacer: { minWidth: FILTER_NAV.resetMinWidth },
  title: { flex: 1, textAlign: 'center' },
  reset: { minWidth: FILTER_NAV.resetMinWidth, alignItems: 'flex-end' },
  resetLabel: { color: PlatformColor('systemBlue') },
}))

export default FilterSheetNav
