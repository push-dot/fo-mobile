import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Badge, Text } from '@/shared/components'
import { CALENDAR_EVENT_LAYOUT } from '../../constants'
import type { CalendarEventProps } from '../../types'

const CalendarEvent = ({ event }: CalendarEventProps) => (
  <View style={styles.event}>
    <View style={styles.day}>
      <Text v="c2" weight="600" color="t3">
        {event.date?.dow}
      </Text>
      <Text v="b1" weight="400">
        {event.date?.day}
      </Text>
    </View>
    <View style={styles.stripe(event.date?.color ?? 'green')} />
    <View style={styles.grow}>
      <Text v="b2" weight="700" numberOfLines={1}>
        {event.title}
      </Text>
      <Text v="c2" color="t3">
        {event.sub}
      </Text>
    </View>
    {event.badge ? <Badge {...event.badge} /> : null}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  event: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], minHeight: CALENDAR_EVENT_LAYOUT.eventMinHeight },
  day: { width: CALENDAR_EVENT_LAYOUT.dayWidth, alignItems: 'center' },
  stripe: (color: 'red' | 'orange' | 'green') => ({ width: CALENDAR_EVENT_LAYOUT.stripeWidth, alignSelf: 'stretch', marginVertical: theme.spacing[2], borderRadius: CALENDAR_EVENT_LAYOUT.stripeBorderRadius, backgroundColor: theme.colors[color] }),
  grow: { flex: 1, minWidth: 0 },
}))

export default CalendarEvent
