import { router } from 'expo-router'
import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { useCompanyVerification } from '../api/hooks'
import { COMPANY_TITLE } from '../constants'
import { companyVerificationState, companyVerificationValue } from '../utils'

const CompanyVerifyRow = () => {
  const { data: v, isLoading } = useCompanyVerification()
  if (isLoading) return null
  const state = companyVerificationState(v)
  const value = companyVerificationValue(v)
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${COMPANY_TITLE}, ${value}`}
      onPress={() => router.push('/settings/company')}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.labels}>
        <Text v="b1" weight="700">
          {COMPANY_TITLE}
        </Text>
        <Text v="c1" color={state === 'EXPIRED' ? 'red' : 't3'} numberOfLines={1}>
          {state === 'NONE' ? '회사 메일로 지금 다니는 회사를 인증해 보세요' : value}
        </Text>
      </View>
      <Icon name="chev" size={18} color="t3" />
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    marginHorizontal: theme.spacing[5],
    paddingHorizontal: theme.spacing[4],
    paddingVertical: 14,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.fill,
  },
  pressed: { opacity: 0.7 },
  labels: { flex: 1, minWidth: 0, gap: 2 },
}))

export default CompanyVerifyRow
