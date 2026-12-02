import { Stack } from 'expo-router'
import { SIGNUP_TERMS_VIEW_ROUTE, TermsConsentForm, useSignupTerms } from '@/features/auth'

const TermsScreen = () => {
  const { busy, error, submit, leave } = useSignupTerms()
  return (
    <>
      <Stack.Screen options={{ gestureEnabled: false }} />
      <TermsConsentForm termsViewRoute={SIGNUP_TERMS_VIEW_ROUTE} busy={busy} error={error} onSubmit={submit} onBack={leave} padRows />
    </>
  )
}

export default TermsScreen
