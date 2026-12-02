import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Switch, Text } from '@/shared/components'
import { COMPANY_BADGE, COMPANY_BADGE_ROW_LAYOUT } from '../constants'
import { useCompanyBadgeToggle } from '../hooks'
import type { CompanyBadgeRowProps } from '../types'

const CompanyBadgeRow = ({ v }: CompanyBadgeRowProps) => {
  const badge = useCompanyBadgeToggle(v)
  return (
    <View style={styles.badgeRow}>
      <Text v="b1" style={styles.badgeLabel}>
        {COMPANY_BADGE}
      </Text>
      <Switch label={COMPANY_BADGE} value={badge.value} onValueChange={badge.toggle} />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  badgeRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], minHeight: COMPANY_BADGE_ROW_LAYOUT.badgeRowMinHeight, marginTop: -theme.spacing[3] },
  badgeLabel: { flex: 1 },
}))

export default CompanyBadgeRow
