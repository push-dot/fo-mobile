import { Observe } from 'expo-observe'
import { redactPii, redactStack } from '@/shared/utils/redact-pii'

const withoutPii = (error: unknown) => {
  if (!(error instanceof Error)) return new Error(redactPii(String(error)))
  const clean = new Error(redactPii(error.message))
  clean.name = error.name
  clean.stack = error.stack ? redactStack(error.stack) : undefined
  return clean
}

export const reportError = (error: unknown) => Observe.reportError(withoutPii(error))

export const installErrorReporting = () => {
  Observe.configure({ errorHandlingEnabled: false, networkTraces: false })
  const previous = ErrorUtils.getGlobalHandler()
  ErrorUtils.setGlobalHandler((error, isFatal) => {
    reportError(error)
    previous(error, isFatal)
  })
}
