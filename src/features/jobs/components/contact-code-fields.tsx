import type { ReactNode } from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, Text, TextField } from '../../../shared/components'
import { CONTACT_CODE, CONTACT_CODE_SENT, CONTACT_CONFIRM, CONTACT_FIELD_HEIGHT, CONTACT_RESEND, CONTACT_SEND } from '../constants'

const CODE_RE = /^\d{6}$/

type Props = {
  field: ReactNode
  canSend: boolean
  sent: boolean
  code: string
  onCode: (code: string) => void
  busy: boolean
  error: string | null
  onSend: () => void
  onConfirm: () => void
}

const ContactCodeFields = ({ field, canSend, sent, code, onCode, busy, error, onSend, onConfirm }: Props) => (
  <>
    <View style={styles.row}>
      <View style={styles.flex}>{field}</View>
      {sent ? null : <Button label={CONTACT_SEND} paddingX={18} style={styles.side} disabled={busy || !canSend} onPress={onSend} />}
    </View>
    {sent ? (
      <>
        <View style={styles.row}>
          <View style={styles.flex}>
            <TextField
              value={code}
              onChangeText={(v) => onCode(v.replace(/\D/g, '').slice(0, 6))}
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              autoFocus
              minHeight={CONTACT_FIELD_HEIGHT}
              placeholder={CONTACT_CODE}
              accessibilityLabel={CONTACT_CODE}
            />
          </View>
          <Button label={CONTACT_CONFIRM} paddingX={18} style={styles.side} disabled={busy || !CODE_RE.test(code)} onPress={onConfirm} />
        </View>
        <View style={styles.sentRow}>
          <Text v="c1" color="t3">
            {CONTACT_CODE_SENT}
          </Text>
          <Button label={CONTACT_RESEND} variant="secondary" size="sm" disabled={busy} onPress={onSend} />
        </View>
      </>
    ) : null}
    {error ? (
      <Text v="c1" color="red" accessibilityRole="alert">
        {error}
      </Text>
    ) : null}
  </>
)

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  sentRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  side: { minHeight: CONTACT_FIELD_HEIGHT },
  flex: { flex: 1 },
}))

export default ContactCodeFields
