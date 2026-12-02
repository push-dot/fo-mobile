import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, Text } from '@/shared/components'
import { COMPANY_EXPIRED_NOTE, COMPANY_NO_BADGE_NOTE, COMPANY_REMOVE, COMPANY_STATE_LABEL } from '../constants'
import { useCompanyRemove } from '../hooks'
import { companyVerificationPeriod, companyVerificationState } from '../utils'
import type { CompanyVerifiedCardProps } from '../types'

const CompanyVerifiedCard = ({ v }: CompanyVerifiedCardProps) => {
  const remove = useCompanyRemove()
  const state = companyVerificationState(v)
  const expired = state === 'EXPIRED'
  return (
    <View style={styles.card}>
      <Text v="c1" weight="700" color={expired ? 'red' : 'ac'}>
        {expired ? COMPANY_STATE_LABEL.EXPIRED : COMPANY_STATE_LABEL.VERIFIED}
      </Text>
      <Text v="h2">{v.companyName ?? v.emailDomain}</Text>
      <Text v="c1" color="t3">
        {companyVerificationPeriod(v)}
      </Text>
      {expired ? (
        <Text v="b2" color="t2">
          {COMPANY_EXPIRED_NOTE}
        </Text>
      ) : null}
      {state === 'VERIFIED' && !v.companyName ? (
        <Text v="b2" color="t2">
          {COMPANY_NO_BADGE_NOTE}
        </Text>
      ) : null}
      <View style={styles.remove}>
        <Button label={COMPANY_REMOVE} variant="secondary" size="sm" disabled={remove.pending} onPress={remove.ask} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing[1],
    padding: theme.spacing[5],
    borderRadius: theme.radius.card,
    backgroundColor: theme.colors.fill,
  },
  remove: { alignItems: 'flex-start', marginTop: theme.spacing[3] },
}))

export default CompanyVerifiedCard
