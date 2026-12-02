import { useState } from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, Sheet, SheetScroll, SkeletonRows, Text } from '@/shared/components'
import { useSheetScrollMax } from '@/shared/hooks/use-sheet-scroll-max'
import { showToast } from '@/shared/stores/toast-store'
import { spacing } from '@/theme'
import { useBotSchedules, useDeleteSchedule, useToggleSchedule } from '../../api/hooks'
import {
  RETRY_LABEL,
  SCHEDULE_ADD,
  SCHEDULE_DELETE_FAILED,
  SCHEDULE_LOADING_LINES,
  SCHEDULE_LOADING_ROWS,
  SCHEDULE_TOGGLE_FAILED,
  SCHEDULES_EMPTY_BODY,
  SCHEDULES_EMPTY_TITLE,
  SCHEDULES_ERROR,
} from '../../constants'
import type { BotSchedulesSheetProps } from '../../types'
import { schedulesTitle, schedulesView } from '../../utils'
import ScheduleForm from './schedule-form'
import ScheduleRow from './schedule-row'

const BotSchedulesSheet = ({ botId }: BotSchedulesSheetProps) => {
  const schedules = useBotSchedules(botId)
  const toggle = useToggleSchedule(botId)
  const remove = useDeleteSchedule(botId)
  const bound = useSheetScrollMax()
  const [adding, setAdding] = useState(false)
  if (adding) return <ScheduleForm botId={botId} onDone={() => setAdding(false)} />
  const list = schedules.data ?? []
  const view = schedulesView({ isLoading: schedules.isLoading, isError: schedules.isError, count: schedules.data ? list.length : null })
  return (
    <Sheet gap={spacing[2]} onLayout={bound.onSheetLayout} action={{ label: SCHEDULE_ADD, onPress: () => setAdding(true) }}>
      <Text v="h3" accessibilityRole="header" style={styles.title}>
        {schedulesTitle(list.length)}
      </Text>
      {view === 'loading' ? <SkeletonRows count={SCHEDULE_LOADING_ROWS} lines={SCHEDULE_LOADING_LINES} /> : null}
      {view === 'error' ? (
        <View style={styles.note} accessibilityRole="alert">
          <Text v="b2" color="t2">
            {SCHEDULES_ERROR}
          </Text>
          <Button label={RETRY_LABEL} variant="secondary" size="sm" pending={schedules.isFetching} onPress={schedules.refetch} />
        </View>
      ) : null}
      {view === 'empty' ? (
        <View style={styles.note}>
          <Text v="b1" weight="600">
            {SCHEDULES_EMPTY_TITLE}
          </Text>
          <Text v="b2" color="t2">
            {SCHEDULES_EMPTY_BODY}
          </Text>
        </View>
      ) : null}
      {view === 'list' ? (
        <SheetScroll style={styles.scroll(bound.maxHeight)} onLayout={bound.onScrollLayout}>
          {list.map((schedule) => (
            <ScheduleRow
              key={schedule.id}
              schedule={schedule}
              onToggle={(on) => void toggle(schedule.id, on).catch(() => showToast({ message: SCHEDULE_TOGGLE_FAILED, tone: 'error' }))}
              onDelete={() => void remove(schedule.id).catch(() => showToast({ message: SCHEDULE_DELETE_FAILED, tone: 'error' }))}
            />
          ))}
        </SheetScroll>
      ) : null}
    </Sheet>
  )
}

const styles = StyleSheet.create((theme) => ({
  title: { paddingTop: theme.spacing[1] },
  note: { alignItems: 'flex-start', gap: theme.spacing[2], paddingVertical: theme.spacing[3] },
  scroll: (maxHeight: number | undefined) => ({ marginTop: theme.spacing[2], maxHeight }),
}))

export default BotSchedulesSheet
