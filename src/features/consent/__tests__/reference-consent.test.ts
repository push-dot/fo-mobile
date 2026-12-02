import { describe, expect, it } from 'vitest'
import { needsReferenceConsent } from '../utils'

describe('needsReferenceConsent', () => {
  it('asks only when the reference consent is explicitly off', () => {
    expect(needsReferenceConsent({ referenceData: false })).toBe(true)
    expect(needsReferenceConsent({ referenceData: true })).toBe(false)
    expect(needsReferenceConsent(null)).toBe(false)
    expect(needsReferenceConsent(undefined)).toBe(false)
  })
})
