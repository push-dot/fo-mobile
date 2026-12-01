import { ApiError } from '@push/api-client'
import { CONTACT_CODE_EXPIRED, CONTACT_CODE_INVALID, CONTACT_TAKEN_BODY, CONTACT_TAKEN_MOVE, CONTACT_TAKEN_PHONE_BODY, CONTACT_TAKEN_PHONE_MOVE, CONTACT_TRY_AGAIN, contactCooldown } from '../constants'

export { contactMissing, contactRequired } from '@push/api-client'

export const contactFailureLine = (error: unknown) => {
  if (!(error instanceof ApiError)) return CONTACT_TRY_AGAIN
  if (error.code === 'PHONE_CODE_INVALID' || error.code === 'EMAIL_CODE_INVALID') return CONTACT_CODE_INVALID
  if (error.code === 'PHONE_CODE_EXPIRED' || error.code === 'EMAIL_CODE_EXPIRED') return CONTACT_CODE_EXPIRED
  const wait = Number(error.details?.retryAfterSec)
  if (error.code === 'RATE_LIMITED' && Number.isFinite(wait) && wait > 0) return contactCooldown(wait)
  return CONTACT_TRY_AGAIN
}

export const phoneTaken = (error: unknown) =>
  error instanceof ApiError && error.code === 'PHONE_TAKEN' ? { canMoveDocuments: error.details?.canMoveDocuments === true } : null

export const takenCopy = (canMoveDocuments: boolean) =>
  canMoveDocuments
    ? { body: CONTACT_TAKEN_BODY, confirm: CONTACT_TAKEN_MOVE }
    : { body: CONTACT_TAKEN_PHONE_BODY, confirm: CONTACT_TAKEN_PHONE_MOVE }

export const movedToast = (moved: { documents: number; files: number }) =>
  moved.documents === 0 && moved.files === 0 ? '번호를 연결했어요' : `서류 ${moved.documents}개와 파일 ${moved.files}개를 옮겼어요`
