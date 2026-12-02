import { APP_TERMS_VIEW_ROUTE, TermsConsentForm, useReconsentTerms } from '@/features/auth'

const ReconsentTermsScreen = () => {
  const { busy, error, submit } = useReconsentTerms()
  return <TermsConsentForm termsViewRoute={APP_TERMS_VIEW_ROUTE} busy={busy} error={error} onSubmit={submit} />
}

export default ReconsentTermsScreen
