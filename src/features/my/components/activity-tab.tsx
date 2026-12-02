import type { ComponentType } from 'react'
import { ScrollView } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Chip, ChipRow } from '@/shared/components'
import { spacing } from '@/theme'
import { ACTIVITY_LIST_PAD, ACTIVITY_SUBS, ACTIVITY_TAB_LAYOUT } from '../constants'
import type { ActivitySub, ActivityTabProps } from '../types'
import ActivityApplications from './activity-applications'
import ActivityBookmarks from './activity-bookmarks'
import ActivityFollows from './activity-follows'
import ActivityPosts from './activity-posts'
import CalendarView from './calendar-view'

const SUB_VIEWS: Record<ActivitySub, ComponentType> = {
  applications: ActivityApplications,
  calendar: CalendarView,
  bookmarks: ActivityBookmarks,
  follows: ActivityFollows,
  posts: ActivityPosts,
}

const ActivityTab = ({ sub, onSub, top = 0, onScroll, lead }: ActivityTabProps) => {
  const SubView = SUB_VIEWS[sub]
  return (
    <ScrollView style={styles.scroll} contentInsetAdjustmentBehavior="automatic" onScroll={onScroll} scrollEventThrottle={ACTIVITY_TAB_LAYOUT.scrollViewScrollEventThrottle} contentContainerStyle={styles.content(top)}>
      {lead}
      <ChipRow paddingTop={spacing[4]}>
        {ACTIVITY_SUBS.map((s) => (
          <Chip key={s.key} label={s.label} on={s.key === sub} onPress={() => onSub(s.key)} />
        ))}
      </ChipRow>
      <SubView />
    </ScrollView>
  )
}

const styles = StyleSheet.create((theme) => ({
  scroll: { backgroundColor: theme.colors.bg },
  content: (top: number) => ({ flexGrow: 1, paddingTop: top, paddingBottom: ACTIVITY_LIST_PAD }),
}))

export default ActivityTab
