import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { CALENDAR_TASKS } from '../../constants'
import { weekCountText } from '../../utils/quick-start-form'
import CalendarEvent from './calendar-event'
import CalendarTask from './calendar-task'
import type { QuickStartCalendarProps } from '../../types'

const QuickStartCalendar = ({ items, task, setTask }: QuickStartCalendarProps) => (
  <>
    <View style={styles.calendar}>
      <Text v="c1" weight="700" color="t3" style={styles.week}>
        {weekCountText(items.length)}
      </Text>
      {items.map((e) => (
        <CalendarEvent key={e.id} event={e} />
      ))}
    </View>
    <View style={styles.wrap}>
      {CALENDAR_TASKS.map((label, i) => (
        <CalendarTask key={label} label={label} on={i === task} onPress={() => setTask(i)} />
      ))}
    </View>
  </>
)

const styles = StyleSheet.create((theme) => ({
  calendar: { paddingVertical: theme.spacing[1], paddingHorizontal: theme.spacing[4], borderRadius: theme.radius.card, backgroundColor: theme.colors.bg2 },
  week: { paddingTop: theme.spacing[2] },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[2] },
}))

export default QuickStartCalendar
