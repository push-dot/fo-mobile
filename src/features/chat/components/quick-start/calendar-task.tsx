import { Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { selectedRing } from '@/theme'
import { Text } from '@/shared/components'
import { CALENDAR_TASK_LAYOUT } from '../../constants'
import type { CalendarTaskProps } from '../../types'

const CalendarTask = ({ label, on, onPress }: CalendarTaskProps) => (
  <Pressable accessibilityRole="radio" accessibilityState={{ selected: on }} onPress={onPress} style={[styles.task, on ? styles.ringOn : styles.ringOff]}>
    <Text v="b1" weight="600">
      {label}
    </Text>
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  task: { height: CALENDAR_TASK_LAYOUT.taskHeight, paddingHorizontal: theme.spacing[5] - selectedRing(theme.colors).borderWidth, justifyContent: 'center', borderRadius: theme.radius.pill },
  ringOn: selectedRing(theme.colors),
  ringOff: { backgroundColor: theme.colors.bg2, borderWidth: selectedRing(theme.colors).borderWidth, borderColor: 'transparent' },
}))

export default CalendarTask
