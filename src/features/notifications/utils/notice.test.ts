import { describe, expect, it } from 'vitest'
import { visibleNotice } from './notice'

const notice = { key: 'terms-1.1', title: '약관과 개인정보 처리방침이 2027년 1월 5일에 바뀌어요', body: '', url: 'https://push.example/terms', effectiveOn: '2027-01-05' }

describe('visibleNotice', () => {
  it('shows the notice until the user closes that notice', () => {
    expect(visibleNotice(notice, null)).toBe(notice)
    expect(visibleNotice(notice, 'terms-1.1')).toBeNull()
  })

  it('shows a newer notice after an older one was closed, and nothing without a notice', () => {
    expect(visibleNotice(notice, 'terms-1.0')).toBe(notice)
    expect(visibleNotice(null, null)).toBeNull()
    expect(visibleNotice(undefined, 'terms-1.1')).toBeNull()
  })
})
