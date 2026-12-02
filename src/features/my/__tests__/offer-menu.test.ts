import type { Offer } from '@push/api-client'
import { describe, expect, it, vi } from 'vitest'
import { viewerBox } from '@push/shared'
import type { OfferMenuDeps } from '../types'
import { TEST_COPY } from './constants'
import { ALERT_RETRY_TRY_BODY } from '../constants'

const { offerMenuSections, offerToast } = await import('../utils')

const party = (id: string) => ({ id, displayName: id, avatarUrl: null, companyName: null, headline: '' })
const offer = { id: 'o1', sender: party('them'), recipient: party('me') } as Offer
const flush = () => new Promise((r) => setTimeout(r, 0))

const deps = (over: Partial<OfferMenuDeps> = {}): OfferMenuDeps => ({
  archive: vi.fn(async () => undefined),
  unarchive: vi.fn(async () => undefined),
  report: vi.fn(async () => undefined),
  block: vi.fn(async () => undefined),
  refresh: vi.fn(async () => undefined),
  back: vi.fn(),
  toast: vi.fn(),
  ...over,
})

describe('offerToast', () => {
  const sent = { ...offer, status: 'SENT' } as Offer

  it('shows failures as the error toast', () => {
    expect(offerToast(sent, 'received', { kind: 'failed', message: ALERT_RETRY_TRY_BODY })).toEqual({ message: ALERT_RETRY_TRY_BODY, tone: 'error', bottom: 20 })
  })

  it('turns undo into the undo action', () => {
    const undo = vi.fn()
    const toast = offerToast(sent, 'received', { kind: 'archived', message: TEST_COPY.offerArchived, undo })
    expect(toast.action?.label).toBe(TEST_COPY.undo)
    toast.action!.onPress()
    expect(undo).toHaveBeenCalled()
  })

  it('draws the archive and block toasts 20pt above the safe inset, as the proposal toast boards do', () => {
    expect(offerToast(sent, 'received', { kind: 'archived', message: TEST_COPY.offerArchived, undo: vi.fn() }).bottom).toBe(20)
    expect(offerToast(sent, 'received', { kind: 'blocked', message: TEST_COPY.blockedJihyeon }).bottom).toBe(20)
  })
})

describe('viewerBox', () => {
  const sent = { ...offer, sender: party('me'), recipient: party('them') } as Offer

  it('takes the side from the session, whatever the route box says', () => {
    expect(viewerBox(offer, 'me', 'sent')).toBe('received')
    expect(viewerBox(sent, 'me', 'received')).toBe('sent')
  })

  it('falls back to the route box when the session is neither party', () => {
    expect(viewerBox(offer, undefined, 'sent')).toBe('sent')
    expect(viewerBox(offer, 'stranger', 'received')).toBe('received')
  })
})

describe('the menu of an offer opened without a box (notification link)', () => {
  const sent = { ...offer, status: 'ACCEPTED', sender: party('me'), recipient: party('them') } as Offer
  const d = { ...deps(), profile: vi.fn(), confirm: vi.fn() }
  const menu = offerMenuSections(sent, viewerBox(sent, 'me', 'received'), d)

  it('offers no archive-offer action on a sent offer', () => {
    expect(menu.map((s) => s.actions.map((a) => a.label))).toEqual([[TEST_COPY.viewHubProfile], [TEST_COPY.report, TEST_COPY.block]])
  })

  it('opens the profile of the other person, never your own', () => {
    menu[0]!.actions[0]!.onPress()
    expect(d.profile).toHaveBeenCalledWith('them')
  })

  it('blocks the other person, never yourself', async () => {
    vi.mocked(d.confirm).mockImplementation((r) => r.onConfirm())
    menu[1]!.actions[1]!.onPress()
    await flush()
    expect(d.block).toHaveBeenCalledWith('them')
  })
})

describe('offerMenuSections', () => {
  const sectionDeps = (over: Partial<OfferMenuDeps> = {}) => ({ ...deps(over), profile: vi.fn(), confirm: vi.fn() })
  const labels = (o: Offer, box: 'received' | 'sent' = 'received') =>
    offerMenuSections(o, box, sectionDeps()).map((s) => s.actions.map((a) => a.label))

  it('offers archive for a received offer and unarchive once it is archived', () => {
    expect(labels(offer)).toEqual([[TEST_COPY.viewHubProfile, TEST_COPY.archiveOffer], [TEST_COPY.report, TEST_COPY.block]])
    expect(labels({ ...offer, archivedAt: '2026-10-01T00:00:00Z' })).toEqual([[TEST_COPY.viewHubProfile, TEST_COPY.unarchive], [TEST_COPY.report, TEST_COPY.block]])
  })

  it('does not archive an offer the viewer sent, but still releases an archived one', () => {
    const sent = { ...offer, sender: party('me'), recipient: party('them') } as Offer
    expect(labels(sent, 'sent')).toEqual([[TEST_COPY.viewHubProfile], [TEST_COPY.report, TEST_COPY.block]])
    expect(labels({ ...sent, archivedAt: '2026-10-01T00:00:00Z' }, 'sent')[0]).toEqual([TEST_COPY.viewHubProfile, TEST_COPY.unarchive])
  })

  it('reports and confirms with a plain toast, staying on the offer', async () => {
    const d = sectionDeps()
    offerMenuSections(offer, 'received', d)[1]!.actions[0]!.onPress()
    await flush()
    expect(d.report).toHaveBeenCalledWith('o1')
    expect(d.back).not.toHaveBeenCalled()
    expect(vi.mocked(d.toast).mock.calls[0]![0]).toMatchObject({ message: TEST_COPY.reportReceived })
    expect(vi.mocked(d.toast).mock.calls[0]![0].tone).toBeUndefined()
  })

  it('lifts the report toast above the bottom bar only when the offer has one', async () => {
    const bottomOf = async (o: Offer, box: 'received' | 'sent') => {
      const d = sectionDeps()
      offerMenuSections(o, box, d)[1]!.actions[0]!.onPress()
      await flush()
      return vi.mocked(d.toast).mock.calls[0]![0].bottom
    }
    expect(await bottomOf({ ...offer, status: 'SENT' } as Offer, 'received')).toBe(92)
    expect(await bottomOf({ ...offer, status: 'ACCEPTED' } as Offer, 'received')).toBe(92)
    expect(await bottomOf({ ...offer, status: 'DECLINED' } as Offer, 'received')).toBe(20)
    expect(await bottomOf({ ...offer, status: 'SENT' } as Offer, 'sent')).toBe(20)
  })

  it('blocks the sender of a received offer and the recipient of a sent one', async () => {
    const d = sectionDeps()
    const sent = { ...offer, sender: party('me'), recipient: party('them') } as Offer
    vi.mocked(d.confirm).mockImplementation((r) => r.onConfirm())
    offerMenuSections(sent, 'sent', d)[1]!.actions[1]!.onPress()
    await flush()
    expect(d.block).toHaveBeenCalledWith('them')
  })

  it('opens the other party hub profile', () => {
    const d = sectionDeps()
    offerMenuSections(offer, 'received', d)[0]!.actions[0]!.onPress()
    expect(d.profile).toHaveBeenCalledWith('them')
  })

  it('asks before blocking and blocks only after the confirm', async () => {
    const d = sectionDeps()
    const block = offerMenuSections(offer, 'received', d)[1]!.actions[1]!
    expect(block.destructive).toBe(true)
    block.onPress()
    expect(d.block).not.toHaveBeenCalled()
    const ask = vi.mocked(d.confirm).mock.calls[0]![0]
    expect(ask).toMatchObject({ title: TEST_COPY.blockThemTitle, confirm: TEST_COPY.blockConfirm, danger: true, body: TEST_COPY.blockBody })
    ask.onConfirm()
    await flush()
    expect(d.block).toHaveBeenCalledWith('them')
    expect(d.back).toHaveBeenCalled()
  })

  it('archives, and unarchives without leaving the screen', async () => {
    const d = sectionDeps()
    offerMenuSections(offer, 'received', d)[0]!.actions[1]!.onPress()
    await flush()
    expect(d.archive).toHaveBeenCalledWith('o1')
    expect(d.back).toHaveBeenCalled()
    const e = sectionDeps()
    offerMenuSections({ ...offer, archivedAt: '2026-10-01T00:00:00Z' }, 'received', e)[0]!.actions[1]!.onPress()
    await flush()
    expect(e.unarchive).toHaveBeenCalledWith('o1')
    expect(e.back).not.toHaveBeenCalled()
    expect(e.toast).not.toHaveBeenCalled()
    expect(e.refresh).toHaveBeenCalled()
  })
})
