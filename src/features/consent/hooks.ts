import { router } from 'expo-router'
import { Alert, Keyboard } from 'react-native'
import { showToast } from '@/shared/stores/toast-store'
import { useConsents, useMarketingConsentQuery, useReferenceConsentAccess, useReferenceConsentQuery } from './api'
import { CONSENT_ROUTE, CONSENT_SAVE_FAILED_BODY, CONSENT_SAVE_FAILED_TITLE, MARKETING_FAILED, REFERENCE_CONSENT_COPY } from './constants'
import { useConsentModal } from './stores'
import type { ConsentCopy, ConsentExits, ReferenceConsentAccess, ReferenceToggleHandlers } from './types'
import { marketingResult, needsReferenceConsent } from './utils'

const showConsentModal = ({ title, body, agree }: ConsentCopy, { onAgree, onLater, onDismiss }: ConsentExits) => {
  Keyboard.dismiss()
  useConsentModal.setState({ request: { title, body, agree, onAgree, onLater, onDismiss } })
  router.push(CONSENT_ROUTE)
}

export const useNeedsReferenceConsent = () => needsReferenceConsent(useConsents().data)

export const useShowConsentModal = () => showConsentModal

export const useReferenceConsentGate = () => {
  const { ensure, grant }: ReferenceConsentAccess = useReferenceConsentAccess()
  return async (proceed: () => void) => {
    if (!needsReferenceConsent(await ensure())) return proceed()
    showConsentModal(REFERENCE_CONSENT_COPY, {
      onAgree: () => void grant().then(proceed, () => Alert.alert(CONSENT_SAVE_FAILED_TITLE, CONSENT_SAVE_FAILED_BODY)),
      onLater: () => undefined,
    })
  }
}

const alertSaveFailed = (title: string) => () => Alert.alert(title, CONSENT_SAVE_FAILED_BODY)

export const useReferenceConsent = () => useReferenceConsentQuery(alertSaveFailed(CONSENT_SAVE_FAILED_TITLE))

export const useMarketingConsent = () =>
  useMarketingConsentQuery({
    onSuccess: (data) => showToast({ message: marketingResult(data.terms?.marketing ?? false, data.terms?.marketingAt ?? null, new Date()) }),
    onError: alertSaveFailed(MARKETING_FAILED),
  })

export const useReferenceToggle = (on: ReferenceToggleHandlers) => {
  const consent = useReferenceConsent()
  return {
    value: !!consent.data?.referenceData,
    toggle: (v: boolean) => consent.save(v, { onSuccess: () => (v ? on.granted() : on.turnedOff()) }),
  }
}
