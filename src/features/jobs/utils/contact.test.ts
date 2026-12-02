import { describe, expect, it } from 'vitest'
import { ApiError } from '@push/api-client'
import { contactFailureLine, movedToast, phoneTaken, takenCopy } from './contact'
import { CONTACT_CODE_EXPIRED, CONTACT_CODE_INVALID, CONTACT_TAKEN_BODY, CONTACT_TAKEN_PHONE_BODY, CONTACT_TRY_AGAIN, MOVED_NONE } from '../constants'
import { TEST_COPY } from '../__tests__/constants'

describe('contact errors', () => {
  it('maps both code kinds to one line', () => {
    expect(contactFailureLine(new ApiError('x', 'EMAIL_CODE_INVALID', 400))).toBe(CONTACT_CODE_INVALID)
    expect(contactFailureLine(new ApiError('x', 'PHONE_CODE_EXPIRED', 400))).toBe(CONTACT_CODE_EXPIRED)
    expect(contactFailureLine(new ApiError('x', 'RATE_LIMITED', 429, { retryAfterSec: 42 }))).toBe(TEST_COPY.cooldown42)
    expect(contactFailureLine(new Error('x'))).toBe(CONTACT_TRY_AGAIN)
  })

  it('offers moving documents only when the server allows it, and the number alone otherwise', () => {
    expect(phoneTaken(new ApiError('x', 'PHONE_TAKEN', 409, { conflict: 'PHONE', canMoveDocuments: true }))).toEqual({ canMoveDocuments: true })
    expect(phoneTaken(new ApiError('x', 'PHONE_TAKEN', 409, { conflict: 'PHONE', canMoveDocuments: false }))).toEqual({ canMoveDocuments: false })
    expect(phoneTaken(new ApiError('x', 'PHONE_CODE_INVALID', 400))).toBeNull()
    expect(takenCopy(true).body).toBe(CONTACT_TAKEN_BODY)
    expect(takenCopy(true).body).toContain(TEST_COPY.takenWithdraws)
    expect(takenCopy(false).body).not.toContain(TEST_COPY.withdraw)
    expect(takenCopy(false).body).toBe(CONTACT_TAKEN_PHONE_BODY)
  })

  it('says what moved, or only that the number is linked', () => {
    expect(movedToast({ documents: 2, files: 1 })).toBe(TEST_COPY.movedTwoAndOne)
    expect(movedToast({ documents: 0, files: 0 })).toBe(MOVED_NONE)
  })
})
