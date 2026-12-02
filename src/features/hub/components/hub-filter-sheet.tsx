import { Platform, Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Chip, FilterGroup, FilterSheetNav, SheetScroll, Text } from '@/shared/components'
import { toggle } from '@/shared/utils'
import { CAREER_STATUSES, EMPTY_SHEET, EXPLORE_CHIPS, FILTER_GROUPS, FILTER_LABEL, RESET_HIT, RESET_LABEL, TENURE_CHIPS, HUB_FILTER_SHEET_LAYOUT } from '../constants'
import type { HubFilterSheetProps } from '../types'
import { exploreLabel, tenureChipOn, toggleExplore, toggleTenureChip } from '../utils/filters'

const HubFilterSheet = ({ draft, sent, onChange, scroll }: HubFilterSheetProps) => {
  const ios = Platform.OS === 'ios'
  const reset = () => onChange(EMPTY_SHEET)
  return (
    <View style={ios ? styles.tight : styles.gap}>
      {ios ? (
        <FilterSheetNav title={FILTER_LABEL} onReset={reset} />
      ) : (
        <View style={styles.header}>
          <Text v="h2" accessibilityRole="header">
            {FILTER_LABEL}
          </Text>
          <Pressable accessibilityRole="button" onPress={reset} hitSlop={RESET_HIT}>
            <Text v="c1" color="ac">
              {RESET_LABEL}
            </Text>
          </Pressable>
        </View>
      )}
      <SheetScroll style={styles.scroll(scroll.maxHeight)} onLayout={scroll.onLayout} contentContainerStyle={ios ? styles.tight : styles.gap}>
        <FilterGroup caption title={FILTER_GROUPS.tenure}>
          {TENURE_CHIPS.map((t) => (
            <Chip sheet key={t.label} label={t.label} check on={tenureChipOn(draft.tenure, t)} onPress={() => onChange({ ...draft, tenure: toggleTenureChip(draft.tenure, t) })} />
          ))}
        </FilterGroup>
        <FilterGroup caption title={FILTER_GROUPS.status}>
          {CAREER_STATUSES.map((s) => (
            <Chip sheet key={s.key} label={s.label} check on={draft.status.includes(s.key)} onPress={() => onChange({ ...draft, status: toggle(draft.status, s.key) })} />
          ))}
        </FilterGroup>
        <FilterGroup caption title={FILTER_GROUPS.explore}>
          {EXPLORE_CHIPS.map((x) => (
            <Chip sheet key={x.key} label={exploreLabel(x.key, x.label, sent)} check on={draft.explore === x.key} onPress={() => onChange(toggleExplore(draft, x.key))} />
          ))}
        </FilterGroup>
      </SheetScroll>
    </View>
  )
}

const styles = StyleSheet.create({
  gap: { gap: HUB_FILTER_SHEET_LAYOUT.gapGap },
  tight: { gap: 0 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  scroll: (maxHeight: number) => ({ maxHeight }),
})

export default HubFilterSheet
