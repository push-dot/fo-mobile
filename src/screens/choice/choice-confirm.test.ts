import { describe, expect, it, vi } from 'vitest'
import { choiceConfirm, toggleChoice } from './choice-confirm'
import { TEST_COPY } from './__tests__/constants'

describe('choiceConfirm', () => {
  it('disables an empty form unless it allows empty and passes the selection on', () => {
    const onConfirm = vi.fn()
    const form = { options: [], confirmLabel: (s: number[]) => `${s.length}`, onConfirm }
    const confirm = choiceConfirm({ title: 't', form } as never, [], false, '')!
    expect(confirm).toMatchObject({ label: '0', disabled: true })
    confirm.onPress()
    expect(onConfirm).toHaveBeenCalledWith([], false)
  })

  it('submits the trimmed input and disables blank text', () => {
    const onSubmit = vi.fn()
    const input = { placeholder: 'p', confirm: TEST_COPY.add, onSubmit }
    expect(choiceConfirm({ title: 't', input } as never, [], false, '  ')!.disabled).toBe(true)
    choiceConfirm({ title: 't', input } as never, [], false, ' a ')!.onPress()
    expect(onSubmit).toHaveBeenCalledWith('a')
  })

  it('falls back to the request confirm', () => {
    const confirm = { label: TEST_COPY.confirm, onPress: vi.fn() }
    expect(choiceConfirm({ title: 't', confirm } as never, [], false, '')).toBe(confirm)
  })
})

describe('toggleChoice', () => {
  it('toggles in a multi pick and replaces in a single pick', () => {
    expect(toggleChoice([1], 2, true)).toEqual([1, 2])
    expect(toggleChoice([1, 2], 1, true)).toEqual([2])
    expect(toggleChoice([1], 2, false)).toEqual([2])
  })
})
