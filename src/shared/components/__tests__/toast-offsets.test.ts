import { describe, expect, it } from 'vitest'
import { toastOffsets } from '../toast-layout'

describe('toast offsets', () => {
  it('keep the artboard gaps above the tab bar', () => {
    expect(toastOffsets(60)).toEqual({ tabs: 74, cta: 92 })
    expect(toastOffsets(80)).toEqual({ tabs: 94, cta: 92 })
  })
})
