import { router } from 'expo-router'
import { ScrollView, View } from 'react-native'
import {
  CAREER_SETTINGS_COPY,
  COMPANY_TITLE,
  companyVerificationValue,
  hiddenCompany,
  hideCompanyLabel,
  hideCompanyNote,
  MY_ROUTES,
  offerListTotal,
  useCompanyVerification,
  useMyFollowers,
  useMyProfile,
  useSettings,
  VISIBILITY,
} from '@/features/my'
import { SettingsGroup, SettingsRow, Switch, NativeTopBar } from '@/shared/components'
import { StyleSheet } from 'react-native-unistyles'
import { SETTINGS_CAREER_SCREEN_LAYOUT, CAREER_PICK_KIND } from './constants'

const SettingsCareerScreen = () => {
  const { s, set } = useSettings()
  const { data: me } = useMyProfile()
  const followers = useMyFollowers()
  const count = offerListTotal(followers)
  const current = VISIBILITY.find((v) => v.key === s?.careerStatusVisibility)
  const { data: verification } = useCompanyVerification()
  const { verified, company } = hiddenCompany(verification, me?.careers)
  return (
    <View style={styles.root}>
      <NativeTopBar title={CAREER_SETTINGS_COPY.title} onBack={() => router.back()} />
      {s ? (
        <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content}>
          <SettingsGroup note={current?.sub(count)}>
            <SettingsRow label={current?.label ?? ''} picker onPress={() => router.push({ pathname: MY_ROUTES.settingsPick, params: { kind: CAREER_PICK_KIND } })} />
          </SettingsGroup>
          <SettingsGroup title={CAREER_SETTINGS_COPY.hideCompany} note={hideCompanyNote(s.hideFromCurrentCompany, verification)}>
            <SettingsRow
              label={hideCompanyLabel(company)}
              sub={verified ? CAREER_SETTINGS_COPY.verifiedSub : CAREER_SETTINGS_COPY.unverifiedSub}
              right={<Switch label={hideCompanyLabel(company)} value={s.hideFromCurrentCompany} onValueChange={(v) => set({ hideFromCurrentCompany: v })} />}
            />
            <SettingsRow label={COMPANY_TITLE} value={companyVerificationValue(verification)} chevron onPress={() => router.push(MY_ROUTES.settingsCompany)} />
          </SettingsGroup>
        </ScrollView>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  root: { flex: 1, backgroundColor: theme.colors.bg },
  content: { paddingTop: 0, paddingHorizontal: theme.spacing[5], paddingBottom: SETTINGS_CAREER_SCREEN_LAYOUT.contentPaddingBottom, gap: SETTINGS_CAREER_SCREEN_LAYOUT.contentGap },
}))

export default SettingsCareerScreen
