import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { monthDay } from '@push/shared'
import { Text } from '@/shared/components'
import { CALENDAR_COPY, CALENDAR_EVENT_ROW_LAYOUT } from '../constants'
import type { CalendarEventRowProps } from '../types'
import { clock, dday, eventSubline, eventTypeLabel } from '../utils'
import { LOCALE } from '@/shared/i18n'

const CalendarEventRow = ({ e, today }: CalendarEventRowProps) => {
  const deadline = e.type === 'DEADLINE'
  const sub = eventSubline(e)
  return (
    <View style={styles.event}>
      <View style={styles.bar} />
      <View style={styles.body}>
        <Text v="c2" weight="700" color="t3">
          {deadline ? `${CALENDAR_COPY.deadline} · ${monthDay(e.startsAt, LOCALE)}` : eventTypeLabel(e.type)}
        </Text>
        <Text v="b1" weight="700" numberOfLines={1}>
          {e.title}
        </Text>
        {sub ? (
          <Text v="c1" color="t3">
            {sub}
          </Text>
        ) : null}
      </View>
      <Text v="c1" weight="600" color="t2">
        {deadline ? dday(e.startsAt, today) : clock(e.startsAt)}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  event: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[5],
  },
  bar: { width: CALENDAR_EVENT_ROW_LAYOUT.barWidth, alignSelf: 'stretch', borderRadius: theme.radius.pill, backgroundColor: theme.colors.t4 },
  body: { flex: 1, minWidth: 0 },
}))

export default CalendarEventRow
