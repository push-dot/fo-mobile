import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { router } from 'expo-router'
import { Icon, Text } from '@/shared/components'
import { useCalendarEvents, useGoogleConnected } from '../api/hooks'
import { CALENDAR_COPY, MY_ROUTES, CALENDAR_VIEW_LAYOUT } from '../constants'
import { useCalendarDay } from '../stores'
import { dayRange, dayTitle, sortedEvents, toDayParam } from '../utils'
import CalendarEventRow from './calendar-event-row'

const CalendarView = () => {
  const today = new Date()
  const selected = useCalendarDay((s) => s.day)
  const { from, to } = dayRange(selected)
  const { data } = useCalendarEvents(from, to)
  const { data: googleConnected } = useGoogleConnected()
  const dayEvents = sortedEvents(data?.data)

  return (
    <View>
      <View style={styles.head}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${dayTitle(selected, today)}, ${CALENDAR_COPY.openCalendar}`}
          onPress={() => router.push(MY_ROUTES.calendar)}
          style={styles.dayButton}
        >
          <Text v="h2" accessibilityRole="header" numberOfLines={1} style={styles.dayTitle}>
            {dayTitle(selected, today)}
          </Text>
          <Icon name="down" size={CALENDAR_VIEW_LAYOUT.downIconSize} color="t1" />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={CALENDAR_COPY.addLabel}
          onPress={() => router.push({ pathname: MY_ROUTES.addEvent, params: { day: toDayParam(selected) } })}
          style={styles.add}
        >
          <Text v="h3" weight="700" color="ac">
            {CALENDAR_COPY.add}
          </Text>
        </Pressable>
      </View>
      {googleConnected === undefined ? null : (
        <Text v="c1" color="t3" style={styles.google}>
          {googleConnected ? CALENDAR_COPY.googleOn : CALENDAR_COPY.googleOff}
        </Text>
      )}
      {!data ? null : dayEvents.length === 0 ? (
        <Text v="b2" color="t3" style={styles.empty}>
          {CALENDAR_COPY.empty}
        </Text>
      ) : (
        dayEvents.map((e) => <CalendarEventRow key={e.id} e={e} today={today} />)
      )}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[1],
    paddingTop: theme.spacing[3],
    paddingLeft: theme.spacing[5],
    paddingRight: theme.spacing[3],
  },
  dayButton: { flex: 1, minHeight: CALENDAR_VIEW_LAYOUT.dayButtonMinHeight, flexDirection: 'row', alignItems: 'center', gap: theme.spacing[1] },
  dayTitle: { flexShrink: 1 },
  add: { height: CALENDAR_VIEW_LAYOUT.addHeight, paddingHorizontal: theme.spacing[1], justifyContent: 'center' },
  google: { paddingBottom: theme.spacing[1], paddingHorizontal: theme.spacing[5] },
  empty: { paddingVertical: CALENDAR_VIEW_LAYOUT.emptyPaddingVertical, paddingHorizontal: theme.spacing[5], textAlign: 'center' },
}))

export default CalendarView
