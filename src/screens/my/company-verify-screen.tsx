import { useState } from 'react'
import { Keyboard, Pressable, ScrollView, View } from 'react-native'
import { router } from 'expo-router'
import { StyleSheet } from 'react-native-unistyles'
import { CONTACT_SEND, MailCodeFields, contactFailureLine } from '@/features/jobs'
import {
  COMPANY_BADGE,
  COMPANY_BODY,
  COMPANY_DONE,
  COMPANY_EMAIL,
  COMPANY_EMAIL_PLACEHOLDER,
  COMPANY_EXPIRED_NOTE,
  COMPANY_HEADING,
  COMPANY_NO_BADGE_NOTE,
  COMPANY_REMOVE,
  COMPANY_REMOVE_BODY,
  COMPANY_REMOVE_TITLE,
  COMPANY_TITLE,
  companyFailureLine,
  companyVerificationPeriod,
  companyVerificationState,
  sendCompanyCode,
  useCompanyBadge,
  useCompanyVerification,
  useCompanyVerified,
  useRemoveCompanyVerification,
  verifyCompanyMail,
} from '@/features/my'
import { Button, NativeTopBar, Switch, Text, askConfirm, showToast } from '@/shared/components'

const CompanyVerifyScreen = () => {
  const { data: v, isLoading } = useCompanyVerification()
  const verified = useCompanyVerified()
  const remove = useRemoveCompanyVerification()
  const badge = useCompanyBadge()
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [sentTo, setSentTo] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const state = companyVerificationState(v)
  const typed = email.trim().toLowerCase()
  const showBadge = (badge.isPending ? badge.variables : v?.showBadge) ?? false

  const run = (job: () => Promise<unknown>) => {
    setBusy(true)
    job().finally(() => setBusy(false))
  }

  const send = () =>
    run(() =>
      sendCompanyCode(typed)
        .then(() => {
          setSentTo(typed)
          setError(null)
        })
        .catch((e: unknown) => setError(companyFailureLine(e) ?? contactFailureLine(e))),
    )

  const confirm = () =>
    sentTo &&
    run(() =>
      verifyCompanyMail(sentTo, code)
        .then((next) => {
          verified(next)
          setEmail('')
          setCode('')
          setSentTo(null)
          setError(null)
          showToast({ message: COMPANY_DONE, tone: 'success' })
        })
        .catch((e: unknown) => setError(companyFailureLine(e) ?? contactFailureLine(e))),
    )

  const askRemove = () =>
    askConfirm({
      title: COMPANY_REMOVE_TITLE,
      body: COMPANY_REMOVE_BODY,
      confirm: '해제하기',
      danger: true,
      onConfirm: () => remove.mutate(),
    })

  return (
    <Pressable accessible={false} onPress={Keyboard.dismiss} style={styles.root}>
      <NativeTopBar title={COMPANY_TITLE} onBack={() => router.back()} />
      {isLoading ? null : (
        <ScrollView contentInsetAdjustmentBehavior="automatic" keyboardShouldPersistTaps="handled" contentContainerStyle={styles.body}>
          {v ? (
            <View style={styles.card}>
              <Text v="c1" weight="700" color={state === 'EXPIRED' ? 'red' : 'ac'}>
                {state === 'EXPIRED' ? '만료' : '인증됨'}
              </Text>
              <Text v="h2">{v.companyName ?? v.emailDomain}</Text>
              <Text v="c1" color="t3">
                {companyVerificationPeriod(v)}
              </Text>
              {state === 'EXPIRED' ? (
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
                <Button
                  label={COMPANY_REMOVE}
                  variant="secondary"
                  size="sm"
                  disabled={remove.isPending}
                  onPress={askRemove}
                />
              </View>
            </View>
          ) : null}
          {state === 'VERIFIED' && v?.companyName ? (
            <View style={styles.badgeRow}>
              <Text v="b1" style={styles.badgeLabel}>
                {COMPANY_BADGE}
              </Text>
              <Switch label={COMPANY_BADGE} value={showBadge} onValueChange={(on) => badge.mutate(on)} />
            </View>
          ) : null}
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
                email={email}
                onEmail={(next) => {
                  setEmail(next)
                  setSentTo(null)
                }}
                sentTo={sentTo}
                code={code}
                onCode={setCode}
                sendLabel={CONTACT_SEND}
                busy={busy}
                error={error}
                onSend={send}
                onConfirm={confirm}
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
    paddingBottom: 48,
    gap: 28,
  },
  card: {
    gap: theme.spacing[1],
    padding: theme.spacing[5],
    borderRadius: theme.radius.card,
    backgroundColor: theme.colors.fill,
  },
  remove: { alignItems: 'flex-start', marginTop: theme.spacing[3] },
  badgeRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], minHeight: 44, marginTop: -theme.spacing[3] },
  badgeLabel: { flex: 1 },
  section: { gap: theme.spacing[3] },
  title: { fontSize: 24, lineHeight: 33 },
}))

export default CompanyVerifyScreen
