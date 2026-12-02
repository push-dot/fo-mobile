import { Keyboard, Pressable, ScrollView, View } from 'react-native'
import { router } from 'expo-router'
import { StyleSheet } from 'react-native-unistyles'
import { CONTACT_SEND, MailCodeFields, contactFailureLine } from '@/features/jobs'
import {
  COMPANY_BODY,
  COMPANY_EMAIL,
  COMPANY_EMAIL_PLACEHOLDER,
  COMPANY_HEADING,
  COMPANY_TITLE,
  CompanyBadgeRow,
  CompanyVerifiedCard,
  companyVerificationState,
  useCompanyVerification,
  useCompanyVerifyForm,
} from '@/features/my'
import { NativeTopBar, Text } from '@/shared/components'
import { COMPANY_VERIFY_SCREEN_LAYOUT } from './constants'

const CompanyVerifyScreen = () => {
  const { data: v, isLoading } = useCompanyVerification()
  const form = useCompanyVerifyForm(contactFailureLine)
  const state = companyVerificationState(v)
  return (
    <Pressable accessible={false} onPress={Keyboard.dismiss} style={styles.root}>
      <NativeTopBar title={COMPANY_TITLE} onBack={() => router.back()} />
      {isLoading ? null : (
        <ScrollView contentInsetAdjustmentBehavior="automatic" keyboardShouldPersistTaps="handled" contentContainerStyle={styles.body}>
          {v ? <CompanyVerifiedCard v={v} /> : null}
          {state === 'VERIFIED' && v?.companyName ? <CompanyBadgeRow v={v} /> : null}
          {state === 'VERIFIED' ? null : (
            <View style={styles.section}>
              <Text accessibilityRole="header" v="h1" style={styles.title}>
                {COMPANY_HEADING}
              </Text>
              <Text v="b2" color="t2">
                {COMPANY_BODY}
              </Text>
              <MailCodeFields
                label={COMPANY_EMAIL}
                placeholder={COMPANY_EMAIL_PLACEHOLDER}
                email={form.email}
                onEmail={form.onEmail}
                sentTo={form.sentTo}
                code={form.code}
                onCode={form.setCode}
                sendLabel={CONTACT_SEND}
                busy={form.busy}
                error={form.error}
                onSend={form.send}
                onConfirm={form.confirm}
              />
            </View>
          )}
        </ScrollView>
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  root: { flex: 1, backgroundColor: theme.colors.bg },
  body: {
    paddingHorizontal: theme.spacing[5],
    paddingTop: theme.spacing[3],
    paddingBottom: COMPANY_VERIFY_SCREEN_LAYOUT.bodyPaddingBottom,
    gap: COMPANY_VERIFY_SCREEN_LAYOUT.bodyGap,
  },
  section: { gap: theme.spacing[3] },
  title: { fontSize: COMPANY_VERIFY_SCREEN_LAYOUT.titleFontSize, lineHeight: COMPANY_VERIFY_SCREEN_LAYOUT.titleLineHeight },
}))

export default CompanyVerifyScreen
