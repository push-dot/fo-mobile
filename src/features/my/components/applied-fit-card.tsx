import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { APPLIED_FIT_LABEL, APPLIED_FIT_TITLE, FIT_BAR_DELAY, FIT_BAR_STAGGER, FIT_WARN, APPLIED_FIT_CARD_LAYOUT } from '../constants'
import type { AppliedFitCardProps } from '../types'
import { scoreLabel } from '../utils'
import FitBar from './fit-bar'
import FitRing from './fit-ring'

const AppliedFitCard = ({ fit, onPress }: AppliedFitCardProps) => {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={APPLIED_FIT_LABEL}
      accessibilityValue={{ text: scoreLabel(fit.score) }}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.head}>
        <FitRing score={fit.score} kind="card" />
        <View style={styles.title}>
          <Text v="c1" weight="700" color="t3" numberOfLines={1}>
            {APPLIED_FIT_TITLE}
          </Text>
        </View>
        <Icon name="chev" size={APPLIED_FIT_CARD_LAYOUT.chevIconSize} color="t3" />
      </View>
      {fit.parts.map((p, i) => (
        <View key={p.label} style={styles.part}>
          <Text v="c1" color="t2" style={styles.partLabel}>
            {p.label}
          </Text>
          <FitBar pct={p.pct} low={p.low} delay={FIT_BAR_DELAY + i * FIT_BAR_STAGGER} />
          <Text v="c1" weight="700" style={styles.partValue}>
            {p.value}
          </Text>
        </View>
      ))}
      {fit.weakness ? (
        <View style={styles.weakness}>
          <Text v="c1" weight="800" color="orange">
            {FIT_WARN}
          </Text>
          <Text v="c1" color="t2" style={styles.weaknessText}>
            {fit.weakness}
          </Text>
        </View>
      ) : null}
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  card: { padding: theme.spacing[5], borderRadius: theme.radius.card, backgroundColor: theme.colors.bg2, gap: theme.spacing[3] },
  cardPressed: { backgroundColor: theme.colors.fill },
  head: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[4] },
  title: { flex: 1, minWidth: 0, gap: theme.spacing[1] },
  part: { flexDirection: 'row', alignItems: 'center', gap: APPLIED_FIT_CARD_LAYOUT.partGap },
  partLabel: { width: APPLIED_FIT_CARD_LAYOUT.partLabelWidth },
  partValue: { width: APPLIED_FIT_CARD_LAYOUT.partValueWidth, textAlign: 'right', fontVariant: ['tabular-nums'] },
  weakness: { flexDirection: 'row', gap: theme.spacing[2] },
  weaknessText: { flex: 1 },
}))

export default AppliedFitCard
