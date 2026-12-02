import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import type { PushDocCareerProps } from '../types'
import { careerPeriod } from '../utils'
import { PUSH_DOC_CAREER_LAYOUT } from '../constants'

const PushDocCareer = ({ cr, last }: PushDocCareerProps) => (
  <View style={styles.career}>
    <View style={styles.rail}>
      <View style={[styles.dot, !!cr.endedOn && styles.dotEnded]} />
      {!last ? <View style={styles.railLine} /> : null}
    </View>
    <View style={[styles.body, last && styles.bodyLast]}>
      <Text v="b1" weight="700">
        {cr.company} · {cr.role}
      </Text>
      {cr.startedOn ? (
        <Text v="c1" color="t3">
          {careerPeriod({ startedOn: cr.startedOn, endedOn: cr.endedOn })}
        </Text>
      ) : null}
      {cr.description ? (
        <Text v="b2" color="t2" style={styles.description}>
          {cr.description}
        </Text>
      ) : null}
    </View>
  </View>
)

const styles = StyleSheet.create((theme) => ({
  career: { flexDirection: 'row', gap: theme.spacing[4] },
  rail: { alignItems: 'center', paddingTop: theme.spacing[2] },
  dot: { width: PUSH_DOC_CAREER_LAYOUT.dotWidth, height: PUSH_DOC_CAREER_LAYOUT.dotHeight, borderRadius: theme.radius.pill, backgroundColor: theme.colors.ac },
  dotEnded: { backgroundColor: theme.colors.t4 },
  railLine: { flex: 1, width: PUSH_DOC_CAREER_LAYOUT.railLineWidth, backgroundColor: theme.colors.line, marginTop: theme.spacing[1] },
  body: { flex: 1, paddingBottom: theme.spacing[3] },
  bodyLast: { paddingBottom: 0 },
  description: { marginTop: theme.spacing[1] },
}))

export default PushDocCareer
