import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import type { StageStepsProps } from '../types'
import { stageSteps } from '../utils'
import { STAGE_STEPS_LAYOUT } from '../constants'

const StageSteps = ({ a }: StageStepsProps) => {
  const steps = stageSteps(a.stage, a.appliedAt, a.stageEnteredAt)
  return (
    <View style={styles.steps}>
      {steps.map((s, i) => {
        const on = s.state !== 'todo'
        return (
          <View key={s.label} style={styles.step}>
            <View style={styles.track}>
              {i > 0 ? <View style={[styles.lineIn, on && styles.on]} /> : null}
              {i < steps.length - 1 ? <View style={[styles.lineOut, steps[i + 1]!.state !== 'todo' && styles.on]} /> : null}
              {s.state === 'now' ? <View style={styles.halo} /> : null}
              <View style={[styles.node, on && styles.on]} />
            </View>
            <Text v="c1" weight={s.state === 'now' ? '700' : '600'} color={on ? 't1' : 't3'}>
              {s.label}
            </Text>
            {s.date ? (
              <Text v="c2" color="t3" style={styles.date}>
                {s.date}
              </Text>
            ) : null}
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  steps: { flexDirection: 'row' },
  step: { flex: 1, alignItems: 'center', gap: theme.spacing[2] },
  track: { height: STAGE_STEPS_LAYOUT.trackHeight, alignSelf: 'stretch', justifyContent: 'center' },
  lineIn: { position: 'absolute', left: 0, right: '50%', height: STAGE_STEPS_LAYOUT.lineInHeight, backgroundColor: theme.colors.fill2 },
  lineOut: { position: 'absolute', left: '50%', right: 0, height: STAGE_STEPS_LAYOUT.lineOutHeight, backgroundColor: theme.colors.fill2 },
  halo: { position: 'absolute', alignSelf: 'center', width: STAGE_STEPS_LAYOUT.haloWidth, height: STAGE_STEPS_LAYOUT.haloHeight, borderRadius: theme.radius.pill, backgroundColor: theme.colors.acSoft },
  node: { alignSelf: 'center', width: STAGE_STEPS_LAYOUT.nodeWidth, height: STAGE_STEPS_LAYOUT.nodeHeight, borderRadius: theme.radius.pill, backgroundColor: theme.colors.fill2 },
  on: { backgroundColor: theme.colors.ac },
  date: { marginTop: -theme.spacing[1] },
}))

export default StageSteps
