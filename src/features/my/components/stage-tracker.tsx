import { monthDay } from '@push/shared'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { STAGE_TRACKER_COPY } from '../constants'
import type { StageTrackerProps } from '../types'
import { stageFlow } from '../utils'
import NextEventCard from './next-event-card'
import StageSteps from './stage-steps'

const StageTracker = ({ a }: StageTrackerProps) => {
  const applied = monthDay(a.appliedAt)
  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <Text v="h3">{stageFlow(a.stage).headline}</Text>
        {applied ? (
          <Text v="c1" weight="600" color="t2">
            {applied} {STAGE_TRACKER_COPY.applied}
          </Text>
        ) : null}
      </View>
      <StageSteps a={a} />
      <NextEventCard applicationId={a.id} />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  card: {
    paddingTop: theme.spacing[5],
    paddingHorizontal: theme.spacing[4],
    paddingBottom: theme.spacing[4],
    borderRadius: theme.radius.card,
    backgroundColor: theme.colors.bg2,
    gap: theme.spacing[4],
  },
  head: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', paddingHorizontal: theme.spacing[1] },
}))

export default StageTracker
