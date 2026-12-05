import { ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { REGION_LIST_HEIGHT, REGION_ROW, SIDO_LABEL, SIDOS } from '../constants'
import { useRegionRows } from '../hooks'
import type { FilterRegionsProps } from '../types'
import { formatCount } from '../utils/filters'
import FilterRow from './filter-row'

const FilterRegions = ({ draft, onToggle, maxHeight = REGION_LIST_HEIGHT, onLayout }: FilterRegionsProps) => {
  const { sido, setSido, rows } = useRegionRows(draft)
  return (
    <View style={styles.row(Math.min(REGION_LIST_HEIGHT, maxHeight))} onLayout={onLayout}>
      <ScrollView style={styles.sidos} contentContainerStyle={styles.sidoList} nestedScrollEnabled>
        {SIDOS.map((s) => (
          <FilterRow key={s} label={SIDO_LABEL(s)} on={s === sido} count="" onPress={() => setSido(s)} />
        ))}
      </ScrollView>
      <ScrollView style={styles.flex} contentContainerStyle={styles.list} nestedScrollEnabled>
        {rows.map((r) => (
          <FilterRow key={r.value} label={r.label} count={formatCount(r.count)} check on={draft.location.includes(r.value)} onPress={() => onToggle(r.value)} />
        ))}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: (height: number) => ({ flexDirection: 'row', gap: theme.spacing[2], height }),
  sidos: { width: REGION_ROW.sidoWidth, flexGrow: 0, borderRightWidth: 1, borderColor: theme.colors.line },
  sidoList: { gap: REGION_ROW.gap, paddingRight: theme.spacing[2] },
  flex: { flex: 1 },
  list: { gap: REGION_ROW.gap },
}))

export default FilterRegions
