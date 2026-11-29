import { describe, expect, it } from 'vitest'
import { offerState } from './offer-state'

describe('offerState', () => {
  it('shows the offer action while the profile loads or is open to offers', () => {
    expect(offerState(undefined)).toBe('open')
    expect(offerState({ openToOffers: true })).toBe('open')
  })

  it('hides the action when the profile is not taking offers', () => {
    expect(offerState({ openToOffers: false })).toBe('hidden')
  })

  it('marks the action sent once the viewer has offered', () => {
    expect(offerState({ openToOffers: true, offered: true })).toBe('sent')
    expect(offerState({ openToOffers: false, offered: true })).toBe('sent')
  })
})
