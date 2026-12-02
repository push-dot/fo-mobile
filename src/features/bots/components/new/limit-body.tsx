import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Badge, Mascot, Text } from '@/shared/components'
import { CURRENT_PLAN, LIMIT_MASCOTS, LIMIT_PLAN_ROW, LIMIT_MASCOT, LIMIT_OVERLAP, LIMIT_BODY_LAYOUT } from '../../constants'
import type { LimitBodyProps } from '../../types'
import { limitCopy } from '../../utils'

const LimitBody = ({ limit }: LimitBodyProps) => {
  const copy = limit ? limitCopy(limit) : null
  if (!copy) return null
  return (
    <View>
      <View style={styles.limitHead}>
        <View style={styles.limitMascots}>
          {LIMIT_MASCOTS.map((color, i) => (
            <View key={color} style={i > 0 && styles.overlap}>
              <Mascot size={LIMIT_MASCOT} color={color} motion={{ mode: 'still' }} />
            </View>
          ))}
        </View>
        <Text v="h2" accessibilityRole="header" style={styles.center}>
          {copy.title}
        </Text>
        <Text v="b2" color="t3" style={styles.center}>
          {copy.body}
        </Text>
      </View>
      <View style={styles.plans}>
        {copy.rows.map((row, i) => (
          <View key={row.plan} style={[styles.planRow, i > 0 && styles.planRowDivided]}>
            <Text v="b1" weight="700">
              {row.plan}
            </Text>
            {row.current ? <Badge label={CURRENT_PLAN} /> : null}
            <Text v="b1" weight="700" color="t2" style={styles.planValue}>
              {row.value}
            </Text>
          </View>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  center: { textAlign: 'center' },
  limitHead: { alignItems: 'center', gap: LIMIT_BODY_LAYOUT.limitHeadGap, paddingTop: LIMIT_BODY_LAYOUT.limitHeadPaddingTop, paddingHorizontal: LIMIT_BODY_LAYOUT.limitHeadPaddingHorizontal },
  limitMascots: { flexDirection: 'row', marginBottom: LIMIT_BODY_LAYOUT.limitMascotsMarginBottom },
  overlap: { marginLeft: LIMIT_OVERLAP },
  plans: { marginTop: theme.spacing[5], backgroundColor: theme.colors.bg2, borderRadius: theme.radius.lg, paddingHorizontal: theme.spacing[4] },
  planRow: { minHeight: LIMIT_PLAN_ROW, flexDirection: 'row', alignItems: 'center', gap: LIMIT_BODY_LAYOUT.planRowGap, borderTopWidth: 0, borderTopColor: theme.colors.line },
  planRowDivided: { borderTopWidth: 1 },
  planValue: { marginLeft: 'auto' },
}))

export default LimitBody
