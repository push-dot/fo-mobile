import { describe, expect, it } from 'vitest'
import { accessLabel, accessMenu } from './access-mode'
import { ACCESS_TITLE } from '../constants'
import { ACCESS_MODE_TEXT } from '../__tests__/constants'

describe('accessMenu', () => {
  it('offers the three modes under the sheet title and marks the saved one', () => {
    const picked: string[] = []
    const [section] = accessMenu('ALWAYS_ASK', (mode) => picked.push(mode))
    expect(section!.title).toBe(ACCESS_TITLE)
    expect(section!.actions.map((a) => [a.label, a.selected])).toEqual([
      [ACCESS_MODE_TEXT.alwaysAsk, true],
      [ACCESS_MODE_TEXT.auto, false],
      [ACCESS_MODE_TEXT.runNow, false],
    ])
    section!.actions[2]!.onPress()
    expect(picked).toEqual(['BYPASS'])
  })

  it('reads a missing setting as auto', () => {
    expect(accessLabel(undefined)).toBe(ACCESS_MODE_TEXT.auto)
    expect(accessMenu(null, () => undefined)[0]!.actions.find((a) => a.selected)?.key).toBe('AUTO')
  })
})
