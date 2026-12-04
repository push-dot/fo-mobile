import { ApiError } from '@push/api-client'
import {
  CONTACT_CODE_ERRORS,
  CONTACT_COOLDOWN,
  CONTACT_MAIL_SENT,
  CONTACT_TAKEN_BODY,
  CONTACT_TAKEN_MOVE,
  CONTACT_TAKEN_PHONE_BODY,
  CONTACT_TAKEN_PHONE_MOVE,
  CONTACT_TRY_AGAIN,
  MOVED_NONE,
  MOVED_TEMPLATE,
} from '../constants'
import type { MovedCounts, PhoneConflict } from '../types'

export const contactMailSent = (email: string) => CONTACT_MAIL_SENT(email)

export const contactCooldown = (sec: number) => CONTACT_COOLDOWN(sec)

export const contactFailureLine = (error: unknown) => {
  if (!(error instanceof ApiError)) return CONTACT_TRY_AGAIN
  const coded = CONTACT_CODE_ERRORS.get(error.code)
  if (coded) return coded
  const wait = Number(error.details?.retryAfterSec)
  if (error.code === 'RATE_LIMITED' && Number.isFinite(wait) && wait > 0) return contactCooldown(wait)
  return CONTACT_TRY_AGAIN
}

export const phoneTaken = (error: unknown): PhoneConflict | null =>
  error instanceof ApiError && error.code === 'PHONE_TAKEN' ? { canMoveDocuments: error.details?.canMoveDocuments === true } : null

export const takenCopy = (canMoveDocuments: boolean) =>
  canMoveDocuments
    ? { body: CONTACT_TAKEN_BODY, confirm: CONTACT_TAKEN_MOVE }
    : { body: CONTACT_TAKEN_PHONE_BODY, confirm: CONTACT_TAKEN_PHONE_MOVE }

export const movedToast = (moved: MovedCounts) =>
  moved.documents === 0 && moved.files === 0 ? MOVED_NONE : MOVED_TEMPLATE(moved.documents, moved.files)
