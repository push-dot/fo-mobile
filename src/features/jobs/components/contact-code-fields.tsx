import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, Text, TextField } from '@/shared/components'
import { isOtpComplete, otpDigits } from '@/features/auth'
import { CONTACT_CODE, CONTACT_CODE_SENT, CONTACT_CONFIRM, CONTACT_FIELD_HEIGHT, CONTACT_RESEND, CONTACT_SEND, CONTACT_SIDE_PADDING } from '../constants'
import type { ContactCodeFieldsProps } from '../types'

const ContactCodeFields = ({ field, canSend, sent, code, onCode, busy, error, onSend, onConfirm }: ContactCodeFieldsProps) => (
  <>
    <View style={styles.row}>
      <View style={styles.flex}>{field}</View>
      {sent ? null : <Button label={CONTACT_SEND} paddingX={CONTACT_SIDE_PADDING} style={styles.side} disabled={busy || !canSend} onPress={onSend} />}
    </View>
    {sent ? (
      <>
        <View style={styles.row}>
          <View style={styles.flex}>
            <TextField
              value={code}
              onChangeText={(v) => onCode(otpDigits(v))}
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              autoFocus
              minHeight={CONTACT_FIELD_HEIGHT}
              placeholder={CONTACT_CODE}
              accessibilityLabel={CONTACT_CODE}
            />
          </View>
          <Button label={CONTACT_CONFIRM} paddingX={CONTACT_SIDE_PADDING} style={styles.side} disabled={busy || !isOtpComplete(code)} onPress={onConfirm} />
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
