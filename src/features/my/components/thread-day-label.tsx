import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { THREAD_DAY_LABEL_LIFT } from '../constants'
import type { ThreadDayLabelProps } from '../types'

const ThreadDayLabel = ({ day }: ThreadDayLabelProps) =>
  day ? (
    <Text v="c2" weight="600" color="t3" style={styles.dayLabel}>
      {day}
    </Text>
  ) : null

const styles = StyleSheet.create({ dayLabel: { textAlign: 'center', paddingTop: THREAD_DAY_LABEL_LIFT } })

export default ThreadDayLabel
