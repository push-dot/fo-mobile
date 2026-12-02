export const consent = { referenceData: false }

export const grantReference = () => {
  consent.referenceData = true
}

export const hasReferenceConsent = () => consent.referenceData
