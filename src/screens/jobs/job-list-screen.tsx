import { router } from 'expo-router'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import {
  ALL_LABEL,
  BLANK_LINE,
  EMPTY,
  FILTER_KEYS,
  JOB_FILTER_ROUTE,
  JOBS_TITLE,
  POSTING_SORTS,
  POSTINGS_COUNT,
  PostingGrid,
  SEARCH_LABEL,
  SORT_PREFIX,
  chipText,
  countLabel,
  formatCount,
  isEmpty,
  useJobList,
} from '@/features/jobs'
import { Chip, ChipRow, Icon, Menu, ScreenBar, Skeleton, Text } from '@/shared/components'
import { spacing } from '@/theme'
import { ROUTES } from '@/shared/navigation/routes'
import { JOB_LIST_SCREEN_LAYOUT, ACTION_ICON } from './constants'

const JobListScreen = () => {
  const jobs = useJobList()
  const { filters, sort, setFilters, setSort } = jobs

  const header = (
    <View style={styles.header}>
      <ChipRow paddingTop={spacing[1]}>
        <Chip label={ALL_LABEL} on={isEmpty(filters)} onPress={() => setFilters(EMPTY)} />
        {FILTER_KEYS.map((k) => (
          <Chip key={k} label={chipText(k, filters)} trail="menu" on={filters[k].length > 0} onPress={() => router.push({ pathname: JOB_FILTER_ROUTE, params: { kind: k } })} />
        ))}
      </ChipRow>
      {jobs.isPending ? (
        <View style={styles.loading}>
          <Skeleton width={JOB_LIST_SCREEN_LAYOUT.skeletonWidth} height={JOB_LIST_SCREEN_LAYOUT.skeletonHeight} />
        </View>
      ) : (
        <View style={styles.meta}>
          <Text v="c1" weight="600" color="t3">
            {jobs.total === undefined ? BLANK_LINE : countLabel(POSTINGS_COUNT, formatCount(jobs.total))}
          </Text>
          <Menu
            accessibilityLabel={`${SORT_PREFIX}${jobs.sortLabel}`}
            actions={POSTING_SORTS.map((s) => ({ key: s.key, label: s.label, selected: s.key === sort, onPress: () => setSort(s.key) }))}
          >
            <View style={styles.sort}>
              <Text v="c1" weight="600" color="t2">
                {jobs.sortLabel}
              </Text>
              <Icon name="down" size={JOB_LIST_SCREEN_LAYOUT.downIconSize} color="t2" />
            </View>
          </Menu>
        </View>
      )}
    </View>
  )

  return (
    <View style={styles.screen}>
      <ScreenBar
        bar={{
          title: JOBS_TITLE,
          onBack: () => router.back(),
          actions: [{ icon: ACTION_ICON.search, label: SEARCH_LABEL, onPress: () => router.push(ROUTES.search) }],
        }}
      >
        {({ topInset }) => <PostingGrid filters={jobs.query} header={header} onReset={() => setFilters(EMPTY)} topInset={topInset} />}
      </ScreenBar>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  header: { backgroundColor: theme.colors.bg },
  loading: { paddingHorizontal: theme.spacing[5], paddingTop: theme.spacing[5], paddingBottom: theme.spacing[3] },
  meta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: theme.spacing[5], paddingTop: JOB_LIST_SCREEN_LAYOUT.metaPaddingTop, marginBottom: -1 },
  sort: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[1], minHeight: JOB_LIST_SCREEN_LAYOUT.sortMinHeight },
  screen: { flex: 1, backgroundColor: theme.colors.bg },
}))

export default JobListScreen
