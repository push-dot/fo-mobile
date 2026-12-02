import { beforeEach, describe, expect, it, vi } from 'vitest'
import { activeToastHost, mountToastHost, useToastHosts } from '../toast-hosts'
import { mountSheet, sizeSheet, topSheet, useToastSheets } from '../toast-sheets'
import { hideToast, showToast, toastDuration, useToastStore } from '../toast-store'
import { TEST_COPY } from './constants'

const undo = (message: string) => showToast({ message, action: { label: TEST_COPY.undo, onPress: vi.fn() } })
const failure = (message: string) => showToast({ message, tone: 'error', alert: true })

beforeEach(() => {
  useToastStore.setState({ current: null, queued: [] })
  useToastHosts.setState({ hosts: [] })
  useToastSheets.setState({ sheets: [] })
})

describe('toast store', () => {
  it('shows the newest toast in place of the current one', () => {
    showToast({ message: TEST_COPY.saved })
    const first = useToastStore.getState().current!.id
    showToast({ message: TEST_COPY.linkRemoved })
    expect(useToastStore.getState().current).toMatchObject({ message: TEST_COPY.linkRemoved })
    expect(useToastStore.getState().current!.id).not.toBe(first)
  })

  it('ignores a hide for a toast that was already replaced', () => {
    showToast({ message: 'a' })
    const stale = useToastStore.getState().current!.id
    showToast({ message: 'b' })
    hideToast(stale)
    expect(useToastStore.getState().current).toMatchObject({ message: 'b' })
    hideToast(useToastStore.getState().current!.id)
    expect(useToastStore.getState().current).toBeNull()
  })

  it('keeps queued toasts in order when a normal toast replaces a live undo, and shows that queue next', () => {
    undo(TEST_COPY.docDeleted)
    failure(TEST_COPY.firstFail)
    failure(TEST_COPY.nextFail)
    showToast({ message: TEST_COPY.saved })
    expect(useToastStore.getState().current).toMatchObject({ message: TEST_COPY.saved })
    expect(useToastStore.getState().queued.map((toast) => toast.message)).toEqual([TEST_COPY.firstFail, TEST_COPY.nextFail])
    hideToast(useToastStore.getState().current!.id)
    expect(useToastStore.getState().current).toMatchObject({ message: TEST_COPY.firstFail })
    hideToast(useToastStore.getState().current!.id)
    expect(useToastStore.getState().current).toMatchObject({ message: TEST_COPY.nextFail })
    expect(useToastStore.getState().queued).toEqual([])
  })

  it('removes a queued toast by id and still shows whatever is left', () => {
    undo(TEST_COPY.docDeleted)
    failure(TEST_COPY.firstFail)
    failure(TEST_COPY.nextFail)
    const [first] = useToastStore.getState().queued
    hideToast(first!.id)
    expect(useToastStore.getState().current).toMatchObject({ message: TEST_COPY.docDeleted })
    expect(useToastStore.getState().queued.map((toast) => toast.message)).toEqual([TEST_COPY.nextFail])
    hideToast(useToastStore.getState().current!.id)
    expect(useToastStore.getState().current).toMatchObject({ message: TEST_COPY.nextFail })
  })

  it('clears the toast and its queue when a sheet opens on Android, and floats later toasts over the top open sheet', () => {
    undo(TEST_COPY.docDeleted)
    failure(TEST_COPY.docDeleteFailed)
    const closeLower = mountSheet('lower', 'android')
    expect(useToastStore.getState().current).toBeNull()
    expect(useToastStore.getState().queued).toEqual([])
    sizeSheet('lower', 240)
    const closeUpper = mountSheet('upper', 'android')
    sizeSheet('upper', 180)
    expect(topSheet(useToastSheets.getState())).toBe(180)
    closeUpper()
    expect(topSheet(useToastSheets.getState())).toBe(240)
    closeLower()
    expect(topSheet(useToastSheets.getState())).toBe(0)
  })

  it('keeps the toast and its queue when a sheet opens on iOS', () => {
    undo(TEST_COPY.docDeleted)
    failure(TEST_COPY.docDeleteFailed)
    const close = mountSheet('sheet', 'ios')
    expect(useToastStore.getState().current).toMatchObject({ message: TEST_COPY.docDeleted })
    expect(useToastStore.getState().queued.map((toast) => toast.message)).toEqual([TEST_COPY.docDeleteFailed])
    sizeSheet('sheet', 200)
    expect(topSheet(useToastSheets.getState())).toBe(200)
    close()
    expect(topSheet(useToastSheets.getState())).toBe(0)
    expect(useToastStore.getState().current).toMatchObject({ message: TEST_COPY.docDeleted })
  })

  it('keeps a live undo toast when a failure toast arrives', () => {
    showToast({ message: TEST_COPY.docDeleted, action: { label: TEST_COPY.undo, onPress: vi.fn() } })
    const undo = useToastStore.getState().current!
    showToast({ message: TEST_COPY.docDeleteFailed, tone: 'error', alert: true })
    expect(useToastStore.getState().current).toMatchObject({ id: undo.id, message: TEST_COPY.docDeleted, action: { label: TEST_COPY.undo } })
    hideToast(undo.id)
    expect(useToastStore.getState().current).toMatchObject({ message: TEST_COPY.docDeleteFailed, tone: 'error' })
  })

  it('keeps an undo toast up longer than a plain one', () => {
    expect(toastDuration({ message: 'a', action: { label: TEST_COPY.undo, onPress: vi.fn() } })).toBeGreaterThan(toastDuration({ message: 'a' }))
  })
})

describe('toast hosts', () => {
  it('lets the last mounted host show toasts and hands back on unmount', () => {
    const unmountRoot = mountToastHost('root')
    const unmountSheet = mountToastHost('sheet')
    expect(activeToastHost(useToastHosts.getState())).toBe('sheet')
    unmountSheet()
    expect(activeToastHost(useToastHosts.getState())).toBe('root')
    unmountRoot()
    expect(activeToastHost(useToastHosts.getState())).toBeUndefined()
  })
})
