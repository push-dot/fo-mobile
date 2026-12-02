import { describe, expect, it } from 'vitest'
import { hideToast, showToast, toastLive, useToastStore } from '../toast-store'
import { TEST_COPY } from './constants'

describe('toastLive', () => {
  it('holds while the toast shows and ends when it is hidden or replaced by a plain toast', () => {
    const undo = showToast({ message: TEST_COPY.careerDeleted, action: { label: TEST_COPY.undo, onPress: () => undefined } })
    expect(toastLive(useToastStore.getState(), undo)).toBe(true)
    hideToast(undo)
    expect(toastLive(useToastStore.getState(), undo)).toBe(false)

    const first = showToast({ message: TEST_COPY.careerDeleted, action: { label: TEST_COPY.undo, onPress: () => undefined } })
    showToast({ message: TEST_COPY.otherNotice })
    expect(toastLive(useToastStore.getState(), first)).toBe(false)
  })
})
