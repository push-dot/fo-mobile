import { describe, expect, it } from 'vitest'
import { ApiError } from '@push/api-client'
import { contactFailureLine, movedToast, phoneTaken, takenCopy } from './contact'
import { CONTACT_TAKEN_BODY, CONTACT_TAKEN_PHONE_BODY } from '../constants'

describe('contact errors', () => {
  it('maps both code kinds to one line', () => {
    expect(contactFailureLine(new ApiError('x', 'EMAIL_CODE_INVALID', 400))).toBe('인증번호가 맞지 않아요')
    expect(contactFailureLine(new ApiError('x', 'PHONE_CODE_EXPIRED', 400))).toBe('인증번호 시간이 지났어요. 다시 받아 주세요')
    expect(contactFailureLine(new ApiError('x', 'RATE_LIMITED', 429, { retryAfterSec: 42 }))).toBe('42초 뒤에 다시 받을 수 있어요')
    expect(contactFailureLine(new Error('x'))).toBe('잠시 후 다시 시도해 주세요.')
  })

  it('offers moving documents only when the server allows it, and the number alone otherwise', () => {
    expect(phoneTaken(new ApiError('x', 'PHONE_TAKEN', 409, { conflict: 'PHONE', canMoveDocuments: true }))).toEqual({ canMoveDocuments: true })
    expect(phoneTaken(new ApiError('x', 'PHONE_TAKEN', 409, { conflict: 'PHONE', canMoveDocuments: false }))).toEqual({ canMoveDocuments: false })
    expect(phoneTaken(new ApiError('x', 'PHONE_CODE_INVALID', 400))).toBeNull()
    expect(takenCopy(true).body).toBe(CONTACT_TAKEN_BODY)
    expect(takenCopy(true).body).toContain('그 계정은 탈퇴돼요')
    expect(takenCopy(false).body).not.toContain('탈퇴')
    expect(takenCopy(false).body).toBe(CONTACT_TAKEN_PHONE_BODY)
  })

  it('says what moved, or only that the number is linked', () => {
    expect(movedToast({ documents: 2, files: 1 })).toBe('서류 2개와 파일 1개를 옮겼어요')
    expect(movedToast({ documents: 0, files: 0 })).toBe('번호를 연결했어요')
  })
})
