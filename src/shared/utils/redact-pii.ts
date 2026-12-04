import { REDACTED_EMAIL, REDACTED_NUMBER, REDACTED_SECRET, STACK_FRAME_START } from './constants'

const EMAIL = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g
const JWT = /\beyJ[\w-]+\.[\w-]+\.[\w-]+/g
const BEARER = /\bBearer\s+[\w.~+/=-]+/gi
const BASIC = /\bBasic\s+[A-Za-z0-9+/=]{8,}/g
const JSON_SECRET = /("[^"]*(?:token|secret|password|api[_-]?key|authorization)[^"]*"\s*:\s*)"[^"]*"/gi
const PAIR_SECRET = /\b((?:[a-z]+_)?(?:token|secret|password|passwd|api[_-]?key|authorization))(\s*[:=]\s*)[^\s,;&"'}]+/gi
const QUERY_SECRET = /([?&#](?:code|key|sig|signature)=)[^&\s"']+/gi
const NUMBER = /\+?\d[\d\s().-]{6,}\d/g

export const redactPii = (text: string) =>
  text
    .replace(EMAIL, REDACTED_EMAIL)
    .replace(JWT, REDACTED_SECRET)
    .replace(BEARER, `Bearer ${REDACTED_SECRET}`)
    .replace(BASIC, `Basic ${REDACTED_SECRET}`)
    .replace(JSON_SECRET, `$1"${REDACTED_SECRET}"`)
    .replace(PAIR_SECRET, `$1$2${REDACTED_SECRET}`)
    .replace(QUERY_SECRET, `$1${REDACTED_SECRET}`)
    .replace(NUMBER, REDACTED_NUMBER)

export const redactStack = (stack: string) => {
  const frames = stack.search(STACK_FRAME_START)
  return frames < 0 ? redactPii(stack) : redactPii(stack.slice(0, frames)) + stack.slice(frames)
}
