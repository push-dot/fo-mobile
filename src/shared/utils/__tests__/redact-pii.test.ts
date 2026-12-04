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

  it('hides secrets in query strings, URL fragments, JSON bodies and auth headers', () => {
    expect(redactPii('redirect https://x.test/cb#access_token=abc123&token_type=bearer&id_token=eyJabc.def.ghi')).toBe(
      'redirect https://x.test/cb#access_token=[secret]&token_type=bearer&id_token=[secret]',
    )
    expect(redactPii('GET /v1/x?apikey=k123&page=2')).toBe('GET /v1/x?apikey=[secret]&page=2')
    expect(redactPii('GET /v1/x?api_key=k123')).toBe('GET /v1/x?api_key=[secret]')
    expect(redactPii('body {"token":"abc","id_token":"d.e.f","name":"x","apiKey":"k"}')).toBe('body {"token":"[secret]","id_token":"[secret]","name":"x","apiKey":"[secret]"}')
    expect(redactPii('Authorization: Basic dXNlcjpwYXNzd29yZA==')).toBe('Authorization: [secret] [secret]')
    expect(redactPii('Basic dXNlcjpwYXNzd29yZA==')).toBe('Basic [secret]')
    expect(redactPii('client_secret=s3cr3t password: hunter2')).toBe('client_secret=[secret] password: [secret]')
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
