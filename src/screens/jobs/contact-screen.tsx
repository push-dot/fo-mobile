import { useLocalSearchParams } from 'expo-router'
import {
  CONTACT_CONTINUE,
  CONTACT_EMAIL,
  CONTACT_FIELD_HEIGHT,
  CONTACT_PHONE,
  CONTACT_TITLE,
  ContactCodeFields,
  ContactDone,
  ContactLoginEmail,
  ContactSection,
  EMAIL_PLACEHOLDER,
  PHONE_PLACEHOLDER,
  useContactForm,
} from '@/features/jobs'
import { Sheet, TextField } from '@/shared/components'
import { firstParam } from '@/shared/utils'
import type { PostingIdParams } from '@/shared/navigation/types'

const ContactScreen = () => {
  const postingId = firstParam(useLocalSearchParams<PostingIdParams>().postingId)
  const form = useContactForm(postingId)
  const { phone, mail } = form

  if (!form.ready) return null

  return (
    <Sheet title={CONTACT_TITLE} action={{ label: CONTACT_CONTINUE, onPress: form.proceed, disabled: !form.canContinue }}>
      <ContactSection label={CONTACT_PHONE}>
        {phone.done ? (
          <ContactDone value={phone.done} />
        ) : (
          <ContactCodeFields
            field={
              <TextField
                value={phone.value}
                onChangeText={phone.onChange}
                keyboardType="phone-pad"
                textContentType="telephoneNumber"
                autoComplete="tel"
                minHeight={CONTACT_FIELD_HEIGHT}
                placeholder={PHONE_PLACEHOLDER}
                accessibilityLabel={CONTACT_PHONE}
              />
            }
            canSend={phone.canSend}
            sent={phone.sent}
            code={phone.code}
            onCode={phone.onCode}
            busy={form.busy}
            error={phone.error}
            onSend={phone.send}
            onConfirm={phone.confirm}
          />
        )}
      </ContactSection>
      <ContactSection label={CONTACT_EMAIL}>
        {mail.done ? (
          <ContactDone value={mail.done} />
        ) : mail.login ? (
          <ContactLoginEmail email={mail.login} busy={form.busy} error={mail.error} onChange={mail.change} />
        ) : (
          <ContactCodeFields
            field={
              <TextField
                value={mail.value}
                onChangeText={mail.onChange}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                autoFocus={mail.hasLogin}
                minHeight={CONTACT_FIELD_HEIGHT}
                placeholder={EMAIL_PLACEHOLDER}
                accessibilityLabel={CONTACT_EMAIL}
              />
            }
            canSend={mail.canSend}
            sent={mail.sent}
            code={mail.code}
            onCode={mail.onCode}
            busy={form.busy}
            error={mail.error}
            onSend={mail.send}
            onConfirm={mail.confirm}
          />
        )}
      </ContactSection>
    </Sheet>
  )
}

export default ContactScreen
