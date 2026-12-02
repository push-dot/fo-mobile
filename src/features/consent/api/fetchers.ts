import { api } from '@/shared/infrastructure'

export const fetchConsents = () => api.me.consents()

export const updateReferenceConsent = (referenceData: boolean) => api.me.updateConsents(referenceData)

export const allowAiReadMyFiles = () => api.me.updateSettings({ allowAiReadMyFiles: true })

export const updateMarketingConsent = (marketing: boolean) => api.me.updateMarketing(marketing)
