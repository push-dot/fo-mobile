import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { useNextEvent } from '../api/hooks'
import { STAGE_TRACKER_COPY, NEXT_EVENT_CARD_LAYOUT } from '../constants'
import { eventWhen } from '../utils'
import type { NextEventCardProps } from '../types'

const NextEventCard = ({ applicationId }: NextEventCardProps) => {
  const { data: e } = useNextEvent(applicationId)
  if (!e) return null
  const d = new Date(e.startsAt)
  return (
    <View style={styles.next}>
      <View style={styles.calendar}>
        <Text v="tab" weight="400" color="t3">
          {d.getMonth() + 1}
          {STAGE_TRACKER_COPY.month}
        </Text>
        <Text v="b2" weight="700" style={styles.calendarDay}>
          {d.getDate()}
        </Text>
      </View>
      <View style={styles.body}>
        <Text v="b2" weight="700" numberOfLines={1}>
          {e.title}
        </Text>
        <Text v="c1" color="t3" numberOfLines={1}>
          {[eventWhen(e.startsAt, new Date()), e.location].filter(Boolean).join(' · ')}
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  next: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[4],
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.paper,
  },
  calendar: { width: NEXT_EVENT_CARD_LAYOUT.calendarWidth, height: NEXT_EVENT_CARD_LAYOUT.calendarHeight, borderRadius: theme.radius.sm, backgroundColor: theme.colors.bg2, alignItems: 'center', justifyContent: 'center' },
  calendarDay: { lineHeight: NEXT_EVENT_CARD_LAYOUT.calendarDayLineHeight, fontVariant: ['tabular-nums'] },
  body: { flex: 1, minWidth: 0 },
}))

export default NextEventCard
