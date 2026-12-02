import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { formatCount } from '@/features/jobs'
import { Chip, Skeleton, Text } from '@/shared/components'
import type { SearchResultsHeaderProps } from '../types'
import { chipLabel, summaryCount } from '../utils/search-tab'
import SearchSortMenu from './search-sort-menu'
import { SEARCH_RESULTS_HEADER_LAYOUT } from '../constants'

const SearchResultsHeader = ({ q, chips, tab, onTab, loading, shown, total, more, sort, onSort }: SearchResultsHeaderProps) => {
  const active = chips.find((c) => c.key === tab)!
  return (
    <>
      <View style={styles.tabs}>
        {chips.map((t) => (
          <Chip key={t.key} label={chipLabel(t.label, t.count === undefined ? undefined : formatCount(t.count))} on={tab === t.key} onPress={() => onTab(t.key)} />
        ))}
      </View>
      {loading ? (
        <View style={styles.skeleton}>
          <Skeleton width={SEARCH_RESULTS_HEADER_LAYOUT.skeletonWidth} height={SEARCH_RESULTS_HEADER_LAYOUT.skeletonHeight} />
        </View>
      ) : shown ? (
        <View style={styles.summary}>
          <Text v="c1" weight="600" color="t3" numberOfLines={1} style={styles.flex}>
            ‘{q}’ {active.label} {summaryCount(formatCount(total), more)}
            {active.unit}
          </Text>
          {tab === 'postings' ? <SearchSortMenu sort={sort} onSort={onSort} /> : null}
        </View>
      ) : null}
    </>
  )
}

const styles = StyleSheet.create((theme) => ({
  tabs: { flexDirection: 'row', gap: theme.spacing[2], paddingHorizontal: theme.spacing[5], paddingTop: theme.spacing[2], paddingBottom: theme.spacing[1] },
  skeleton: { paddingHorizontal: theme.spacing[5], paddingTop: theme.spacing[4], paddingBottom: theme.spacing[1] },
  summary: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: theme.spacing[5], paddingTop: theme.spacing[4], paddingBottom: theme.spacing[1] },
  flex: { flex: 1 },
}))

export default SearchResultsHeader
