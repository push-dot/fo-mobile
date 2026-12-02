import { Alert } from 'react-native'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { askConfirm } from '../alert'
import { TEST_COPY } from './constants'

vi.mock('react-native', () => ({ Alert: { alert: vi.fn() } }))

describe('askConfirm', () => {
  beforeEach(() => vi.clearAllMocks())

  it('opens the native alert with a cancel and a red confirm that runs onConfirm', () => {
    const onConfirm = vi.fn()
    askConfirm({ title: TEST_COPY.deleteTitle, body: TEST_COPY.body, note: TEST_COPY.note, confirm: TEST_COPY.confirm, danger: true, onConfirm })
    const [title, message, buttons] = vi.mocked(Alert.alert).mock.calls[0]!
    expect(title).toBe(TEST_COPY.deleteTitle)
    expect(message).toBe(`${TEST_COPY.body}\n\n${TEST_COPY.note}`)
    expect(buttons).toMatchObject([{ text: TEST_COPY.cancel, style: 'cancel' }, { text: TEST_COPY.confirm, style: 'destructive' }])
    buttons![1]!.onPress!()
    expect(onConfirm).toHaveBeenCalledOnce()
  })

  it('keeps a plain confirm default-styled', () => {
    askConfirm({ title: TEST_COPY.title, body: TEST_COPY.bodyShort, confirm: TEST_COPY.ok, cancel: TEST_COPY.close, onConfirm: vi.fn() })
    expect(vi.mocked(Alert.alert).mock.calls[0]![2]).toMatchObject([{ text: TEST_COPY.close, style: 'cancel' }, { text: TEST_COPY.ok, style: 'default' }])
  })
})
