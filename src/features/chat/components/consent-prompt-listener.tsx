import { useEffect } from 'react'
import { Alert } from 'react-native'
import { useGrantReferenceAccess, useShowConsentModal } from '@/features/consent'
import { CONSENT_COPY, CONSENT_SAVE_FAILED, TRY_LATER } from '../constants'
import { useGrantConsent, useLaterConsent } from '../hooks'
import { dismissConsent, useConsentPrompt } from '../stores'

const ConsentPromptListener = () => {
  const open = useConsentPrompt((s) => s.open)
  const grant = useGrantReferenceAccess().mutate
  const grantConsent = useGrantConsent()
  const laterConsent = useLaterConsent()
  const showConsentModal = useShowConsentModal()
  useEffect(() => {
    if (!open) return
    showConsentModal(CONSENT_COPY, {
      onAgree: () =>
        grant(undefined, {
          onSuccess: grantConsent,
          onError: () => {
            Alert.alert(CONSENT_SAVE_FAILED, TRY_LATER)
            laterConsent()
          },
        }),
      onDismiss: dismissConsent,
    })
  }, [open, grant, grantConsent, laterConsent, showConsentModal])
  return null
}

export default ConsentPromptListener
