import { describe, expect, it, vi } from 'vitest'
import type { PushDocAction } from '../types'
import { TEST_COPY } from './constants'

const { pushDocMenu } = await import('../utils')

const on = (): Record<PushDocAction, () => void> => ({ posting: vi.fn(), rename: vi.fn(), duplicate: vi.fn(), delete: vi.fn() })
const labels = (s: ReturnType<typeof pushDocMenu>) => s.map((g) => g.actions.map((a) => a.label))

describe('pushDocMenu', () => {
  it('lists the board items in two groups for a doc with a posting', () => {
    expect(labels(pushDocMenu({ hasPosting: true }, on()))).toEqual([[TEST_COPY.viewPosting, TEST_COPY.rename, TEST_COPY.duplicate], [TEST_COPY.deleteAction]])
  })

  it('hides view-posting and duplicate for a doc without a posting (POST documents needs an application)', () => {
    expect(labels(pushDocMenu({ hasPosting: false }, on()))).toEqual([[TEST_COPY.rename], [TEST_COPY.deleteAction]])
  })

  it('marks only delete destructive and runs the handler of the tapped item', () => {
    const h = on()
    const actions = pushDocMenu({ hasPosting: true }, h).flatMap((g) => g.actions)
    expect(actions.filter((a) => a.destructive).map((a) => a.label)).toEqual([TEST_COPY.deleteAction])
    actions.find((a) => a.key === 'rename')!.onPress()
    expect(h.rename).toHaveBeenCalledOnce()
    expect(h.delete).not.toHaveBeenCalled()
  })
})
