import { describe, expect, it } from 'vitest'
import { offerState, viewerCanOffer } from './offer-state'

describe('offerState', () => {
  it('shows the offer action while the profile loads or is open to offers', () => {
    expect(offerState(undefined, true)).toBe('open')
    expect(offerState({ openToOffers: true }, true)).toBe('open')
  })

  it('hides the action when the profile is not taking offers', () => {
    expect(offerState({ openToOffers: false }, true)).toBe('hidden')
  })

  it('hides the action until the viewer has verified their company', () => {
    expect(offerState(undefined, false)).toBe('hidden')
    expect(offerState({ openToOffers: true }, false)).toBe('hidden')
  })

  it('marks the action sent once the viewer has offered', () => {
    expect(offerState({ openToOffers: true, offered: true }, true)).toBe('sent')
    expect(offerState({ openToOffers: false, offered: true }, true)).toBe('sent')
    expect(offerState({ openToOffers: true, offered: true }, false)).toBe('sent')
  })
})

describe('viewerCanOffer', () => {
  it('lets employers and company members offer without a personal verification', () => {
    expect(viewerCanOffer({ accountType: 'EMPLOYER', companyId: null }, false)).toBe(true)
    expect(viewerCanOffer({ accountType: 'PERSONAL', companyId: 'co1' }, false)).toBe(true)
  })

  it('lets a plain personal account offer only once verified', () => {
    expect(viewerCanOffer({ accountType: 'PERSONAL', companyId: null }, false)).toBe(false)
    expect(viewerCanOffer({ accountType: 'PERSONAL', companyId: null }, true)).toBe(true)
    expect(viewerCanOffer({}, false)).toBe(false)
    expect(viewerCanOffer(undefined, false)).toBe(false)
  })
})
