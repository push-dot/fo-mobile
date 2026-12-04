import { REDACTED_EMAIL, REDACTED_NUMBER, REDACTED_SECRET, STACK_FRAME_START } from './constants'

const EMAIL = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g
const JWT = /\beyJ[\w-]+\.[\w-]+\.[\w-]+/g
const BEARER = /\bBearer\s+[\w.~+/=-]+/gi
const SECRET_PARAM = /([?&](?:token|access_token|refresh_token|code|key|secret|password)=)[^&\s]+/gi
const NUMBER = /\+?\d[\d\s().-]{6,}\d/g

export const redactPii = (text: string) =>
  text
    .replace(EMAIL, REDACTED_EMAIL)
    .replace(JWT, REDACTED_SECRET)
    .replace(BEARER, `Bearer ${REDACTED_SECRET}`)
    .replace(SECRET_PARAM, `$1${REDACTED_SECRET}`)
    .replace(NUMBER, REDACTED_NUMBER)

export const redactStack = (stack: string) => {
  const frames = stack.search(STACK_FRAME_START)
  return frames < 0 ? redactPii(stack) : redactPii(stack.slice(0, frames)) + stack.slice(frames)
}
