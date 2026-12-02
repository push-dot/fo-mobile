export const error = (status: number, code: string, message: string, details?: Record<string, unknown>) => ({ status, body: { error: { code, message, details } } })
export const notFound = () => error(404, 'NOT_FOUND', 'resource not found')
export const consentRequired = () => error(403, 'CONSENT_REQUIRED', 'reference data consent is required')
export const invalid = (field: string, message: string) => error(400, 'VALIDATION_ERROR', message, { field })
