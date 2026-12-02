import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, CtaBar, Text, TopBar } from '@/shared/components'
import { PRIVACY_POLICY_TERM, TERM_CHECK, TERM_ROWS, TERMS_BODY, TERMS_OPTIONAL, TERMS_PRIVACY_POLICY, TERMS_REQUIRED, TERMS_START, TERMS_TITLE, TERMS_CONSENT_FORM_LAYOUT } from '../constants'
import { useOpenTerm } from '../hooks'
import { useTermsConsent } from '../stores'
import type { TermsConsentFormProps } from '../types'
import { allTermsChecked, isTermKey, requiredTermsChecked } from '../utils/terms'
import TermRow from './term-row'
import TermsAllRow from './terms-all-row'

const TermsConsentForm = ({ termsViewRoute, busy, error, onSubmit, onBack, padRows = false }: TermsConsentFormProps) => {
  const checked = useTermsConsent((state) => state.checked)
  const toggle = useTermsConsent((state) => state.toggle)
  const toggleAll = useTermsConsent((state) => state.toggleAll)
  const openTerm = useOpenTerm(termsViewRoute)
  const requiredOk = requiredTermsChecked(checked)

  const submit = () => {
    if (requiredOk) onSubmit(Boolean(checked.marketing))
  }

  return (
    <View style={styles.screen}>
      <TopBar onBack={onBack} />
      <View style={styles.body}>
        <Text accessibilityRole="header" v="h1" style={styles.title}>
          {TERMS_TITLE}
        </Text>
        <Text v="b2" color="t2" style={styles.subtitle}>
          {TERMS_BODY}
        </Text>
        <View style={styles.all}>
          <TermsAllRow checked={allTermsChecked(checked)} onPress={toggleAll} />
        </View>
        <View style={[styles.rows, padRows && styles.rowsPad]}>
          {TERM_ROWS.map((row) => (
            <TermRow
              key={row.id}
              label={row.label}
              badge={row.required ? TERMS_REQUIRED : TERMS_OPTIONAL}
              required={row.required}
              checked={Boolean(checked[row.id])}
              onPress={() => toggle(row.id)}
              onOpen={isTermKey(row.id) ? () => openTerm(row.id) : undefined}
            />
          ))}
        </View>
        <Pressable accessibilityRole="link" onPress={() => openTerm(PRIVACY_POLICY_TERM)} style={styles.policy}>
          <Text v="c2" color="t2" style={styles.underline}>
            {TERMS_PRIVACY_POLICY}
          </Text>
        </Pressable>
        {error ? (
          <Text v="c1" color="red" accessibilityRole="alert">
            {error}
          </Text>
        ) : null}
      </View>
      <CtaBar>
        <Button label={TERMS_START} disabled={!requiredOk || busy} onPress={submit} style={styles.flex} />
      </CtaBar>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  body: { paddingHorizontal: theme.spacing[6], paddingTop: theme.spacing[3] },
  title: { fontSize: TERMS_CONSENT_FORM_LAYOUT.titleFontSize, lineHeight: TERMS_CONSENT_FORM_LAYOUT.titleLineHeight },
  subtitle: { marginTop: theme.spacing[2] },
  all: { marginTop: theme.spacing[6] },
  rows: { paddingTop: theme.spacing[2] },
  rowsPad: { paddingHorizontal: theme.spacing[4] },
  policy: { alignSelf: 'flex-start', minHeight: TERM_CHECK.linkHeight, justifyContent: 'center' },
  underline: { textDecorationLine: 'underline' },
  flex: { flex: 1 },
}))

export default TermsConsentForm
