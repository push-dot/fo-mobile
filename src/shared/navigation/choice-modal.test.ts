import { beforeEach, describe, expect, it, vi } from 'vitest'
import { TEST_COPY } from './__tests__/constants'

const push = vi.fn()
const dismiss = vi.fn()
vi.mock('expo-router', () => ({ router: { push } }))
vi.mock('react-native', () => ({ Keyboard: { dismiss } }))

describe('showChoiceModal', () => {
  beforeEach(() => {
    push.mockClear()
    dismiss.mockClear()
  })

  it('files the request and opens the sheet route', async () => {
    const { showChoiceModal } = await import('./choice-modal')
    const { useChoiceModal } = await import('./choice-store')
    const request = { title: TEST_COPY.importDoc, items: [{ label: TEST_COPY.pickFile, onPress: vi.fn() }] }
    showChoiceModal(request)
    expect(useChoiceModal.getState().request).toBe(request)
    expect(push).toHaveBeenCalledWith('/choice')
  })

  it('blurs the focused field first, so no caret is left once the sheet is swiped away', async () => {
    const { showChoiceModal } = await import('./choice-modal')
    showChoiceModal({ title: TEST_COPY.resumeDone })
    expect(dismiss).toHaveBeenCalledOnce()
    expect(dismiss.mock.invocationCallOrder[0]).toBeLessThan(push.mock.invocationCallOrder[0]!)
  })
})
