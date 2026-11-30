import { router } from 'expo-router'
import { Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { useCompanyVerification } from '../api/hooks'
import { COMPANY_TITLE } from '../constants'
import { companyVerificationState, companyVerificationValue } from '../utils'

const CompanyVerifyRow = () => {
  const { data: v, isLoading } = useCompanyVerification()
  if (isLoading) return null
  const value = companyVerificationValue(v)
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${COMPANY_TITLE}, ${value}`}
      onPress={() => router.push('/settings/company')}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Text v="b2" weight="600" style={styles.label}>
        {COMPANY_TITLE}
      </Text>
      <Text v="b2" color={companyVerificationState(v) === 'EXPIRED' ? 'red' : 't3'} numberOfLines={1} style={styles.value}>
        {value}
      </Text>
      <Icon name="chev" size={18} color="t3" />
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
    minHeight: 44,
    marginHorizontal: theme.spacing[5],
  },
  pressed: { opacity: 0.7 },
  label: { flex: 1, minWidth: 0 },
  value: { flexShrink: 1 },
}))

export default CompanyVerifyRow
