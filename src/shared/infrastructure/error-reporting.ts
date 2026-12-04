import { Observe } from 'expo-observe'
import { redactPii, redactStack } from '@/shared/utils/redact-pii'
import { REDACTION_FAILED } from './constants'

const cleanCopy = (error: unknown) => {
  if (!(error instanceof Error)) return new Error(redactPii(String(error)))
  const clean = new Error(redactPii(error.message))
  clean.name = error.name
  clean.stack = error.stack ? redactStack(error.stack) : undefined
  return clean
}

const withoutPii = (error: unknown) => {
  try {
    return cleanCopy(error)
  } catch {
    return new Error(REDACTION_FAILED)
  }
}

export const reportError = (error: unknown) => Observe.reportError(withoutPii(error))

export const installErrorReporting = () => {
  Observe.configure({ networkTraces: false })
  const previous = ErrorUtils.getGlobalHandler()
  ErrorUtils.setGlobalHandler((error, isFatal) => previous(withoutPii(error), isFatal))
}
