import { Platform, Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { FilterSheetNav, SheetScroll, Text } from '@/shared/components'
import { toggle } from '@/shared/utils'
import { CHIP_FILTER_OPTIONS, EMPTY, FILTER_TITLES, REGION_SLOT, RESET_HIT, RESET_LABEL, FILTER_SHEET_BODY_LAYOUT } from '../constants'
import type { FilterKey, Filters, FilterSheetBodyProps } from '../types'
import { toggleRegion } from '../utils/filters'
import FilterOptions from './filter-options'
import FilterRegions from './filter-regions'
import FilterSkills from './filter-skills'

const FilterSheetBody = ({ kind, draft, trending, onChange, compact, scroll }: FilterSheetBodyProps) => {
  const ios = Platform.OS === 'ios'
  const set = (list: Filters[FilterKey]) => onChange({ ...draft, [kind]: list })
  const options =
    kind === 'skills' ? (
      <FilterSkills selected={draft.skills} trending={trending} onToggle={(s) => set(toggle(draft.skills, s))} />
    ) : kind === 'location' ? (
      <FilterRegions draft={draft} onToggle={(v) => set(toggleRegion(draft.location, v))} maxHeight={scroll?.maxHeight} onLayout={scroll?.onLayout} />
    ) : (
      <FilterOptions options={CHIP_FILTER_OPTIONS[kind]} selected={draft[kind] as string[]} onToggle={(k) => set(toggle(draft[kind] as string[], k) as Filters[FilterKey])} />
    )
  const isheet = ios && kind !== 'location'
  const reset = () => set(EMPTY[kind])
  return (
    <View style={[styles.body, (compact || isheet) && styles.tight]}>
      {isheet ? (
        <FilterSheetNav title={FILTER_TITLES[kind]} onReset={reset} />
      ) : (
        <View style={[styles.header, compact && styles.headerCompact]}>
          <View style={styles.slot} />
          <Text v="h3" accessibilityRole="header" style={styles.title}>
            {FILTER_TITLES[kind]}
          </Text>
          <Pressable accessibilityRole="button" onPress={reset} hitSlop={RESET_HIT} style={styles.reset}>
            <Text v="c1" weight={ios ? '400' : '700'} color={ios ? 'ac' : 'acText'}>
              {RESET_LABEL}
            </Text>
          </Pressable>
        </View>
      )}
      {scroll && kind !== 'location' ? (
        <SheetScroll keyboardShouldPersistTaps="handled" style={styles.scroll(scroll.maxHeight)} onLayout={scroll.onLayout} contentContainerStyle={isheet ? styles.tight : styles.options}>
          {options}
        </SheetScroll>
      ) : (
        options
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  body: { gap: FILTER_SHEET_BODY_LAYOUT.bodyGap, flexGrow: 1 },
  tight: { gap: 0 },
  options: { gap: FILTER_SHEET_BODY_LAYOUT.optionsGap },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerCompact: { minHeight: FILTER_SHEET_BODY_LAYOUT.headerCompactMinHeight },
  slot: { width: REGION_SLOT },
  title: { flex: 1, textAlign: 'center' },
  reset: { width: REGION_SLOT, alignItems: 'flex-end' },
  scroll: (maxHeight: number) => ({ maxHeight }),
})

export default FilterSheetBody
