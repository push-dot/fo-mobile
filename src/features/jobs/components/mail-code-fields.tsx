import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, Text, TextField } from '@/shared/components'
import { isOtpComplete, otpDigits } from '@/features/auth'
import { isEmail } from '@/shared/utils'
import { CONTACT_CODE, CONTACT_CONFIRM, CONTACT_RESEND } from '../constants'
import { contactMailSent } from '../utils/contact'
import type { MailCodeFieldsProps } from '../types'

const MailCodeFields = ({
  label,
  placeholder,
  email,
  onEmail,
  sentTo,
  code,
  onCode,
  sendLabel,
  busy,
  error,
  onSend,
  onConfirm,
}: MailCodeFieldsProps) => (
  <>
    <TextField
      value={email}
      onChangeText={onEmail}
      keyboardType="email-address"
      autoCapitalize="none"
      autoComplete="email"
      placeholder={placeholder}
      accessibilityLabel={label}
    />
    {sentTo ? (
      <>
        <Text v="c1" color="t2" style={styles.line}>
          {contactMailSent(sentTo)}
        </Text>
        <View style={styles.row}>
          <View style={styles.flex}>
            <TextField
              value={code}
              onChangeText={(v) => onCode(otpDigits(v))}
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              placeholder={CONTACT_CODE}
              accessibilityLabel={CONTACT_CODE}
            />
          </View>
          <Button
            label={CONTACT_CONFIRM}
            disabled={busy || !isOtpComplete(code)}
            onPress={onConfirm}
          />
        </View>
      </>
    ) : null}
    <Button
      label={sentTo ? CONTACT_RESEND : sendLabel}
      variant={sentTo ? 'secondary' : undefined}
      disabled={busy || !isEmail(email)}
      onPress={onSend}
    />
    {error ? (
      <Text v="c1" color="red" accessibilityRole="alert" style={styles.line}>
        {error}
      </Text>
    ) : null}
  </>
)

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  line: { marginTop: -theme.spacing[1] },
  flex: { flex: 1 },
}))

export default MailCodeFields
