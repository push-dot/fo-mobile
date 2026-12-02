import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, Switch, Text } from '@/shared/components'
import { DELETE_LABEL, SCHEDULE_ROW_MIN, SCHEDULE_ROW_LAYOUT } from '../../constants'
import type { ScheduleRowProps } from '../../types'
import { scheduleErrorLine, scheduleTiming } from '../../utils'

const ScheduleRow = ({ schedule, onToggle, onDelete }: ScheduleRowProps) => {
  const error = scheduleErrorLine(schedule.lastError)
  return (
    <View style={styles.row}>
      <View style={styles.body}>
        <Text v="b1" weight="600" numberOfLines={SCHEDULE_ROW_LAYOUT.textNumberOfLines} color={schedule.enabled ? 't1' : 't3'}>
          {schedule.prompt}
        </Text>
        <Text v="c1" color="t3">
          {scheduleTiming(schedule)}
        </Text>
        {error ? (
          <Text v="c1" color="red">
            {error}
          </Text>
        ) : null}
      </View>
      <Switch value={schedule.enabled} label={schedule.prompt} onValueChange={onToggle} />
      <Button label={DELETE_LABEL} variant="secondary" size="sm" onPress={onDelete} />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: { minHeight: SCHEDULE_ROW_MIN, flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], paddingVertical: theme.spacing[3], borderTopWidth: 1, borderTopColor: theme.colors.line },
  body: { flex: 1, gap: SCHEDULE_ROW_LAYOUT.bodyGap },
}))

export default ScheduleRow
