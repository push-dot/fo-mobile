import type { ReferenceConsentFlags } from '../types'

export const needsReferenceConsent = (consents: ReferenceConsentFlags | null | undefined) => consents?.referenceData === false
