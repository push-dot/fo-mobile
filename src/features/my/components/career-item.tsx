import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { careerPeriod } from '../utils'
import type { CareerItemProps } from '../types'
import { CAREER_ITEM_LAYOUT } from '../constants'

const CareerItem = ({ cr, last }: CareerItemProps) => (
  <View style={styles.career}>
    <View style={styles.rail}>
      <View style={[styles.marker, !!cr.endedOn && styles.markerEnded]} />
      {!last ? <View style={styles.railLine} /> : null}
    </View>
    <View style={[styles.body, last && styles.bodyLast]}>
      <Text v="b1" weight="700">
        {cr.company} · {cr.role}
      </Text>
      <Text v="c1" color="t3">
        {careerPeriod(cr)}
      </Text>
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
  marker: { width: CAREER_ITEM_LAYOUT.markerWidth, height: CAREER_ITEM_LAYOUT.markerHeight, borderRadius: theme.radius.xs, backgroundColor: theme.colors.ac },
  markerEnded: { backgroundColor: theme.colors.t4 },
  railLine: { flex: 1, width: CAREER_ITEM_LAYOUT.railLineWidth, backgroundColor: theme.colors.line, marginTop: theme.spacing[1] },
  body: { flex: 1, paddingBottom: theme.spacing[3] },
  bodyLast: { paddingBottom: 0 },
  description: { marginTop: theme.spacing[1] },
}))

export default CareerItem
