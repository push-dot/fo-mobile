import { describe, expect, it } from 'vitest'
import { redactPii, redactStack } from '../redact-pii'

describe('redactPii', () => {
  it('hides phone numbers, emails and tokens in an error message', () => {
    expect(redactPii('인증 실패: +82 10-1234-5678')).toBe('인증 실패: [number]')
    expect(redactPii('send failed for kim.young+test@example.co.kr')).toBe('send failed for [email]')
    expect(redactPii('401 Bearer abc.DEF-123_xyz')).toBe('401 Bearer [secret]')
    expect(redactPii('GET /cb?code=9a8b7c&state=ok')).toBe('GET /cb?code=[secret]&state=ok')
    expect(redactPii('token eyJhbGciOi.eyJzdWIiOiIx.c2ln')).toBe('token [secret]')
  })

  it('keeps ordinary text and short numbers', () => {
    expect(redactPii('Request failed with status 500 after 3 retries')).toBe('Request failed with status 500 after 3 retries')
  })
})

describe('redactStack', () => {
  it('redacts the message line and leaves the frames, so source maps still resolve', () => {
    const stack = 'Error: bad number 010-1234-5678\n    at load (index.android.bundle:1:14812345)\n    at run (index.android.bundle:1:2)'
    expect(redactStack(stack)).toBe('Error: bad number [number]\n    at load (index.android.bundle:1:14812345)\n    at run (index.android.bundle:1:2)')
  })
})
