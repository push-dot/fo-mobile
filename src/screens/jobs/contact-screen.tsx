import { useEffect, useRef, useState, type ReactNode } from 'react'
import { View } from 'react-native'
import { router, useIsFocused, useLocalSearchParams } from 'expo-router'
import { useQueryClient } from '@tanstack/react-query'
import { formatNational, nationalDigits, toE164 } from '@/features/auth'
import {
  CONTACT_CHANGE,
  CONTACT_CONTINUE,
  CONTACT_DONE,
  CONTACT_EMAIL,
  CONTACT_FIELD_HEIGHT,
  CONTACT_KEY,
  CONTACT_LOGIN_EMAIL,
  CONTACT_PHONE,
  CONTACT_TAKEN_CLOSE,
  CONTACT_TAKEN_TITLE,
  CONTACT_TITLE,
  ContactCodeFields,
  contactFailureLine,
  movedToast,
  phoneTaken,
  sendContactEmailCode,
  sendContactPhoneCode,
  useContact,
  verifyContactEmail,
  takenCopy,
  verifyContactPhone,
} from '@/features/jobs'
import { Button, Sheet, Text, TextField, askConfirm, showToast } from '@/shared/components'
import { firstParam } from '@/shared/utility'
import { StyleSheet } from 'react-native-unistyles'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const Section = ({ label, children }: { label: string; children: ReactNode }) => (
  <View style={styles.section}>
    <Text v="c1" weight="700" color="t3">
      {label}
    </Text>
    {children}
  </View>
)

const Done = ({ value }: { value: string }) => (
  <View style={[styles.box, styles.doneRow]}>
    <Text v="b1" weight="700">
      {value}
    </Text>
    <Text v="b2" weight="700" color="ac">
      {CONTACT_DONE}
    </Text>
  </View>
)

const ContactScreen = () => {
  const postingId = firstParam(useLocalSearchParams<{ postingId?: string }>().postingId)
  const qc = useQueryClient()
  const contact = useContact().data
  const [digits, setDigits] = useState('')
  const [phoneCode, setPhoneCode] = useState('')
  const [phoneSent, setPhoneSent] = useState(false)
  const [phoneError, setPhoneError] = useState<string | null>(null)
  const [email, setEmail] = useState<string | null>(null)
  const [mailCode, setMailCode] = useState('')
  const [mailSentTo, setMailSentTo] = useState<string | null>(null)
  const [mailError, setMailError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const e164 = toE164(digits)
  const loginEmail = contact?.loginEmail ?? null
  const useLogin = email === null && !!loginEmail
  const typed = (email ?? '').trim()
  const phoneDone = !!contact?.phone
  const emailDone = !!contact?.email
  const focused = useIsFocused()
  const live = useRef(focused)

  useEffect(() => {
    live.current = focused
    return () => {
      live.current = false
    }
  }, [focused])

  useEffect(() => {
    if (!postingId) router.back()
  }, [postingId])

  const refresh = () => qc.invalidateQueries({ queryKey: CONTACT_KEY })

  const run = (job: () => Promise<unknown>) => {
    setBusy(true)
    job().finally(() => setBusy(false))
  }

  const sendPhone = () =>
    e164 &&
    run(() =>
      sendContactPhoneCode(e164)
        .then(() => {
          setPhoneSent(true)
          setPhoneCode('')
          setPhoneError(null)
        })
        .catch((error: unknown) => setPhoneError(contactFailureLine(error))),
    )

  const confirmPhone = () =>
    e164 &&
    run(() =>
      verifyContactPhone({ phone: e164, code: phoneCode })
        .then(() => {
          setPhoneError(null)
          return refresh()
        })
        .catch((error: unknown) => {
          const conflict = phoneTaken(error)
          if (!conflict) return setPhoneError(contactFailureLine(error))
          setPhoneError(null)
          const code = phoneCode
          const copy = takenCopy(conflict.canMoveDocuments)
          askConfirm({ title: CONTACT_TAKEN_TITLE, body: copy.body, cancel: CONTACT_TAKEN_CLOSE, confirm: copy.confirm, onConfirm: () => movePhone(e164, code) })
        }),
    )

  const movePhone = (phone: string, code: string) =>
    run(() =>
      verifyContactPhone({ phone, code, moveDocuments: true })
        .then((result) => {
          showToast({ message: movedToast(result.moved ?? { documents: 0, files: 0 }) })
          return refresh()
        })
        .catch((error: unknown) => setPhoneError(contactFailureLine(error))),
    )

  const sendMail = () =>
    run(() =>
      sendContactEmailCode(typed)
        .then((sent) => {
          setMailError(null)
          setMailCode('')
          if ('verified' in sent) return refresh()
          setMailSentTo(typed)
          return undefined
        })
        .catch((error: unknown) => setMailError(contactFailureLine(error))),
    )

  const confirmMail = () =>
    mailSentTo &&
    run(() =>
      verifyContactEmail(mailSentTo, mailCode)
        .then(() => {
          setMailError(null)
          return refresh()
        })
        .catch((error: unknown) => setMailError(contactFailureLine(error))),
    )

  const goApply = () => {
    if (live.current) router.replace({ pathname: '/apply', params: { postingId } })
  }

  const proceed = () => {
    if (emailDone) return goApply()
    const to = loginEmail!
    run(() =>
      sendContactEmailCode(to)
        .then(async (sent) => {
          setMailError(null)
          setMailCode('')
          if (!('verified' in sent)) {
            setEmail(to)
            setMailSentTo(to)
            return
          }
          await refresh()
          goApply()
        })
        .catch((error: unknown) => setMailError(contactFailureLine(error))),
    )
  }

  const changeMail = () => {
    setEmail('')
    setMailSentTo(null)
    setMailCode('')
    setMailError(null)
  }

  if (!postingId) return null

  const phoneField = (
    <TextField
      value={formatNational(digits)}
      onChangeText={(next) => {
        setDigits(nationalDigits(next))
        setPhoneSent(false)
        setPhoneCode('')
        setPhoneError(null)
      }}
      keyboardType="phone-pad"
      textContentType="telephoneNumber"
      autoComplete="tel"
      minHeight={CONTACT_FIELD_HEIGHT}
      placeholder="010-1234-5678"
      accessibilityLabel={CONTACT_PHONE}
    />
  )

  const mailField = (
    <TextField
      value={email ?? ''}
      onChangeText={(next) => {
        setEmail(next)
        setMailSentTo(null)
        setMailCode('')
        setMailError(null)
      }}
      keyboardType="email-address"
      autoCapitalize="none"
      autoComplete="email"
      autoFocus={!!loginEmail}
      minHeight={CONTACT_FIELD_HEIGHT}
      placeholder="name@example.com"
      accessibilityLabel={CONTACT_EMAIL}
    />
  )

  return (
    <Sheet
      title={CONTACT_TITLE}
      action={{
        label: CONTACT_CONTINUE,
        onPress: proceed,
        disabled: busy || !phoneDone || !(emailDone || useLogin),
      }}
    >
      <Section label={CONTACT_PHONE}>
        {phoneDone ? (
          <Done value={formatNational(`0${contact.phone!.replace(/^\+82/, '')}`)} />
        ) : (
          <ContactCodeFields
            field={phoneField}
            canSend={!!e164}
            sent={phoneSent}
            code={phoneCode}
            onCode={setPhoneCode}
            busy={busy}
            error={phoneError}
            onSend={sendPhone}
            onConfirm={confirmPhone}
          />
        )}
      </Section>
      <Section label={CONTACT_EMAIL}>
        {emailDone ? (
          <Done value={contact.email!} />
        ) : useLogin ? (
          <>
            <View style={styles.row}>
              <View style={[styles.box, styles.login]}>
                <Text v="b1" numberOfLines={1}>
                  {loginEmail}
                </Text>
                <Text v="c1" color="t3">
                  {CONTACT_LOGIN_EMAIL}
                </Text>
              </View>
              <Button label={CONTACT_CHANGE} variant="secondary" paddingX={18} style={styles.side} disabled={busy} onPress={changeMail} />
            </View>
            {mailError ? (
              <Text v="c1" color="red" accessibilityRole="alert">
                {mailError}
              </Text>
            ) : null}
          </>
        ) : (
          <ContactCodeFields
            field={mailField}
            canSend={EMAIL_RE.test(typed)}
            sent={!!mailSentTo}
            code={mailCode}
            onCode={setMailCode}
            busy={busy}
            error={mailError}
            onSend={sendMail}
            onConfirm={confirmMail}
          />
        )}
      </Section>
    </Sheet>
  )
}

const styles = StyleSheet.create((theme) => ({
  section: { gap: theme.spacing[2] },
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  box: { minHeight: CONTACT_FIELD_HEIGHT, paddingHorizontal: theme.spacing[4], borderRadius: theme.radius.md, backgroundColor: theme.colors.bg2 },
  doneRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  login: { flex: 1, minWidth: 0, justifyContent: 'center', paddingVertical: 6 },
  side: { minHeight: CONTACT_FIELD_HEIGHT },
}))

export default ContactScreen
