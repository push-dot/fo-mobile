import { describe, expect, it, vi } from 'vitest'
import { currentRole, toneLabel, toneMenu, usagePercent } from '../utils/account-menus'
import { TONE_COPY } from '../constants'
import { ACCOUNT_MENUS_TEXT } from './constants'

vi.mock('@/features/my', async () => ({ TONES: (await import('./constants')).MY_MOCK.tones }))

describe('account inline menus', () => {
  it('tone menu selects current', () => {
    const pick = vi.fn()
    const actions = toneMenu('concise', pick)
    expect(actions.map((a) => a.label)).toEqual([TONE_COPY.asIs, ACCOUNT_MENUS_TEXT.professional, ACCOUNT_MENUS_TEXT.confident, ACCOUNT_MENUS_TEXT.concise, ACCOUNT_MENUS_TEXT.techFocused, ACCOUNT_MENUS_TEXT.friendly])
    expect(actions.findIndex((a) => a.selected)).toBe(3)
    actions[1]!.onPress()
    expect(pick).toHaveBeenCalledWith('professional')
  })

  it('tone menu marks as-is when no tone is saved', () => {
    expect(toneMenu(undefined, () => {}).findIndex((a) => a.selected)).toBe(0)
  })

  it('usage percent rounds, clamps and hides without credits', () => {
    expect(usagePercent({ used: 64, total: 100 })).toBe(64)
    expect(usagePercent({ used: 150, total: 100 })).toBe(100)
    expect(usagePercent({ used: 1, total: 3 })).toBe(33)
    expect(usagePercent({ used: 0, total: 0 })).toBeNull()
    expect(usagePercent(null)).toBeNull()
  })

  it('names the tone row as-is for the default tone and the tone name otherwise', () => {
    expect(toneLabel()).toBe(TONE_COPY.asIs)
    expect(toneLabel({ key: 'as_is', label: TONE_COPY.asIs })).toBe(TONE_COPY.asIs)
    expect(toneLabel({ key: 'friendly', label: ACCOUNT_MENUS_TEXT.friendly })).toBe(ACCOUNT_MENUS_TEXT.friendlyTone)
  })

  it('reads the role of the current job, then the headline', () => {
    const careers = [
      { role: ACCOUNT_MENUS_TEXT.serverDeveloper, endedOn: '2022-02' },
      { role: ACCOUNT_MENUS_TEXT.backendEngineer, endedOn: null },
    ]
    expect(currentRole({ headline: ACCOUNT_MENUS_TEXT.paymentBackendHeadline, careers })).toBe(ACCOUNT_MENUS_TEXT.backendEngineer)
    expect(currentRole({ headline: ACCOUNT_MENUS_TEXT.paymentBackendHeadline, careers: [] })).toBe(ACCOUNT_MENUS_TEXT.paymentBackendHeadline)
    expect(currentRole(undefined)).toBeUndefined()
  })
})
