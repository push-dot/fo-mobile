import { router } from 'expo-router'
import { ScrollView, View } from 'react-native'
import { COMPANY_TITLE, companyVerificationState, companyVerificationValue, hideCompanyLabel, hideCompanyNote, useCompanyVerification, useMyFollowers, useMyProfile, useSettings, VISIBILITY } from '@/features/my'
import { SettingsGroup, SettingsRow, Switch, NativeTopBar } from '@/shared/components'
import { StyleSheet } from 'react-native-unistyles'

const SettingsCareerScreen = () => {
  const { s, set } = useSettings()
  const { data: me } = useMyProfile()
  const followers = useMyFollowers()
  const count = followers.data?.page.total ?? followers.data?.data.length ?? 0
  const current = VISIBILITY.find((v) => v.key === s?.careerStatusVisibility)
  const { data: verification } = useCompanyVerification()
  const verified = companyVerificationState(verification) === 'VERIFIED'
  const company = (verified ? verification?.companyName : null) ?? me?.careers.find((x) => !x.endedOn)?.company ?? ''
  return (
    <View style={styles.root}>
      <NativeTopBar title="커리어 상태" onBack={() => router.back()} />
      {s ? (
        <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content}>
          <SettingsGroup note={current?.sub(count)}>
            <SettingsRow label={current?.label ?? ''} picker onPress={() => router.push({ pathname: '/settings/pick', params: { kind: 'career' } })} />
          </SettingsGroup>
          <SettingsGroup title="회사 숨기기" note={hideCompanyNote(s.hideFromCurrentCompany, verification)}>
            <SettingsRow
              label={hideCompanyLabel(company)}
              sub={verified ? '같은 회사 메일로 인증하거나 가입한 사람' : '같은 회사 이메일로 가입한 사람'}
              right={<Switch label={hideCompanyLabel(company)} value={s.hideFromCurrentCompany} onValueChange={(v) => set({ hideFromCurrentCompany: v })} />}
            />
            <SettingsRow label={COMPANY_TITLE} value={companyVerificationValue(verification)} chevron onPress={() => router.push('/settings/company')} />
          </SettingsGroup>
        </ScrollView>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  root: { flex: 1, backgroundColor: theme.colors.bg },
  content: { paddingTop: 0, paddingHorizontal: theme.spacing[5], paddingBottom: 48, gap: 22 },
}))

export default SettingsCareerScreen
