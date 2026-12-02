import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, Text } from '@/shared/components'
import { CONTACT_CHANGE, CONTACT_FIELD_HEIGHT, CONTACT_LOGIN_EMAIL, CONTACT_SIDE_PADDING, CONTACT_LOGIN_EMAIL_LAYOUT } from '../constants'
import type { ContactLoginEmailProps } from '../types'

const ContactLoginEmail = ({ email, busy, error, onChange }: ContactLoginEmailProps) => (
  <>
    <View style={styles.row}>
      <View style={styles.box}>
        <Text v="b1" numberOfLines={1}>
          {email}
        </Text>
        <Text v="c1" color="t3">
          {CONTACT_LOGIN_EMAIL}
        </Text>
      </View>
      <Button label={CONTACT_CHANGE} variant="secondary" paddingX={CONTACT_SIDE_PADDING} style={styles.side} disabled={busy} onPress={onChange} />
    </View>
    {error ? (
      <Text v="c1" color="red" accessibilityRole="alert">
        {error}
      </Text>
    ) : null}
  </>
)

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  box: {
    flex: 1,
    minWidth: 0,
    minHeight: CONTACT_FIELD_HEIGHT,
    paddingHorizontal: theme.spacing[4],
    paddingVertical: CONTACT_LOGIN_EMAIL_LAYOUT.boxPaddingVertical,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.bg2,
    justifyContent: 'center',
  },
  side: { minHeight: CONTACT_FIELD_HEIGHT },
}))

export default ContactLoginEmail
