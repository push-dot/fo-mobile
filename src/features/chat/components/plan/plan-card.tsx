import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { selectedRing } from '@/theme'
import { Badge, Icon, Text } from '@/shared/components'
import { PLAN_CARD_LAYOUT } from '../../constants'
import type { PlanCardProps } from '../../types'

const PlanCard = ({ plan, badge, current, disabled, onPress }: PlanCardProps) => (
  <Pressable accessibilityRole="button" accessibilityState={{ selected: current, disabled }} disabled={disabled} onPress={onPress} style={[styles.card, current && styles.cardOn]}>
    <View style={styles.row}>
      <Text v="h3">{plan.key}</Text>
      {badge ? <Badge label={badge} /> : null}
      <Text v="b2" weight="700" style={styles.price}>
        {plan.price}
      </Text>
    </View>
    <View style={styles.features}>
      {plan.features.map((f) => (
        <View key={f} style={styles.row}>
          <Icon name="check" size={PLAN_CARD_LAYOUT.checkIconSize} color="t1" />
          <Text v="c1" color="t2">
            {f}
          </Text>
        </View>
      ))}
    </View>
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  card: { borderRadius: theme.radius.card, padding: theme.spacing[4] - selectedRing(theme.colors).borderWidth, gap: theme.spacing[2], backgroundColor: theme.colors.bg2, borderWidth: selectedRing(theme.colors).borderWidth, borderColor: 'transparent' },
  cardOn: selectedRing(theme.colors),
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  price: { flex: 1, textAlign: 'right', fontVariant: ['tabular-nums'] },
  features: { gap: theme.spacing[1] },
}))

export default PlanCard
