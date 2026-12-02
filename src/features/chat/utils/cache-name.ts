import { ARTIFACT_FALLBACK_NAME, DOTS_ONLY, UNSAFE_FILE_CHARS } from '../constants'

export const cacheName = (name: string) => {
  const safe = name.replace(UNSAFE_FILE_CHARS, '_')
  return DOTS_ONLY.test(safe) ? ARTIFACT_FALLBACK_NAME : safe
}
