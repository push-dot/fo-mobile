import { ApiError } from '@push/api-client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DELETE_FAILED_BODY, DELETE_REFERENCED, RESTORE_FAILED, RETRY_LABEL, UNDO_MS } from '../constants'
import { TEST_COPY } from './constants'

const remove = vi.hoisted(() => vi.fn())
const archive = vi.hoisted(() => vi.fn())
const restore = vi.hoisted(() => vi.fn())
const invalidateQueries = vi.hoisted(() => vi.fn())
const showToast = vi.hoisted(() => vi.fn())
const alertFailure = vi.hoisted(() => vi.fn())
vi.mock('../api/fetchers', () => {
  const known: Record<string, unknown> = { removeSource: remove, archiveSourceDocument: archive, restoreSourceDocument: restore }
  return new Proxy(known, { has: (_, k) => k !== 'then', get: (_, k) => (k === 'then' ? undefined : (known[k as string] ?? vi.fn())) })
})
vi.mock('@/shared/components', () => ({ showToast, alertFailure, TOAST_ABOVE: {}, askConfirm: vi.fn(), toastOffsets: () => ({}) }))
vi.mock('@/shared/stores/toast-store', () => ({ showToast }))
vi.mock('@/shared/dialogs/alert', () => ({ alertFailure, askConfirm: vi.fn() }))
vi.mock('expo-router', () => ({ router: { push: vi.fn(), back: vi.fn() }, useIsFocused: () => true }))
vi.mock('react-native', () => ({ Alert: { alert: vi.fn() }, Animated: {}, PanResponder: {}, Platform: { OS: 'ios' } }))
vi.mock('@/shared/navigation', () => ({ showChoiceModal: vi.fn() }))
vi.mock('@/shared/infrastructure', () => ({ devOverrides: () => ({}) }))
vi.mock('@/features/auth', () => ({ useSessionUserId: vi.fn() }))
vi.mock('@tanstack/react-query', async (actual) => ({ ...(await actual<object>()), useQueryClient: () => ({ invalidateQueries }) }))
vi.mock('@/theme', () => ({ useThemePreference: vi.fn() }))
vi.mock('@/features/sources', () => ({ useSourceJobs: () => ({ forget: vi.fn(async () => undefined) }), useUploadSource: vi.fn() }))
vi.mock('@/shared/hooks/use-flow-state', () => {
  const states = new Map<string, unknown>()
  return { useFlowState: <T,>(key: string, init: () => T) => (states.has(key) ? states : states.set(key, init())).get(key) as T }
})

const { useDeleteWithUndo: deleteFlow } = await import('../hooks')
const { usePendingDelete } = await import('../stores')

const deleteWithUndo = deleteFlow()

const doc = { id: 's1', fileName: TEST_COPY.resumePdf }
const other = { id: 's2', fileName: TEST_COPY.careerDocx }
const lastToast = () => showToast.mock.lastCall?.[0]
const tapUndo = () => showToast.mock.lastCall?.[0].action.onPress()

beforeEach(() => {
  vi.useFakeTimers()
  vi.clearAllMocks()
  remove.mockResolvedValue(undefined)
  archive.mockResolvedValue(undefined)
  restore.mockResolvedValue(undefined)
  invalidateQueries.mockResolvedValue(undefined)
  usePendingDelete.setState({ hidden: [] })
})
afterEach(async () => {
  await vi.runAllTimersAsync()
  vi.useRealTimers()
})

describe('deleteWithUndo', () => {
  it('archives a Push document (origin AI) instead of DELETE sources/:id, which push-be answers 404', async () => {
    deleteWithUndo({ id: 'doc-ai', fileName: TEST_COPY.moapayResumePdf, aiMade: true })
    await vi.advanceTimersByTimeAsync(UNDO_MS)
    expect(archive).toHaveBeenCalledExactlyOnceWith('doc-ai')
    expect(remove).not.toHaveBeenCalled()
    expect(invalidateQueries).toHaveBeenCalledWith({ queryKey: ['documents'] })
  })

  it('hides the doc and offers undo without deleting yet', () => {
    deleteWithUndo(doc)
    expect(usePendingDelete.getState().hidden).toEqual(['s1'])
    expect(showToast.mock.lastCall?.[0].action.label).toBe(TEST_COPY.undo)
    expect(remove).not.toHaveBeenCalled()
  })

  it('calls documents.restore when undo is tapped after a Push document commits', async () => {
    deleteWithUndo({ id: 'doc-ai', fileName: TEST_COPY.moapayResumePdf, aiMade: true })
    await vi.advanceTimersByTimeAsync(UNDO_MS)
    expect(archive).toHaveBeenCalledExactlyOnceWith('doc-ai')
    tapUndo()
    await Promise.resolve()
    expect(restore).toHaveBeenCalledExactlyOnceWith('doc-ai')
  })

  it('says the undo failed when documents.restore rejects', async () => {
    restore.mockRejectedValueOnce(new Error('offline'))
    deleteWithUndo({ id: 'doc-restore', fileName: TEST_COPY.moapayResumePdf, aiMade: true })
    await vi.advanceTimersByTimeAsync(UNDO_MS)
    tapUndo()
    for (let i = 0; i < 4; i++) await Promise.resolve()
    expect(restore).toHaveBeenCalledOnce()
    expect(lastToast()).toMatchObject({ message: RESTORE_FAILED, alert: true })
  })

  it('does not restore a Push document when undo lands before the archive', async () => {
    deleteWithUndo({ id: 'doc-ai', fileName: TEST_COPY.moapayResumePdf, aiMade: true })
    tapUndo()
    await vi.runAllTimersAsync()
    expect(archive).not.toHaveBeenCalled()
    expect(restore).not.toHaveBeenCalled()
    expect(usePendingDelete.getState().hidden).toEqual([])
  })

  it('does not restore an uploaded file after its delete commits', async () => {
    deleteWithUndo(doc)
    await vi.advanceTimersByTimeAsync(UNDO_MS)
    tapUndo()
    await vi.runAllTimersAsync()
    expect(remove).toHaveBeenCalledOnce()
    expect(restore).not.toHaveBeenCalled()
  })

  it('says the upload is still used by a career record when delete answers 409 REFERENCED_BY_EVIDENCE', async () => {
    remove.mockRejectedValueOnce(new ApiError('conflict', 'INVALID_TRANSITION', 409, { reason: 'REFERENCED_BY_EVIDENCE', evidenceCount: 1 }))
    deleteWithUndo(doc, 74)
    await vi.runAllTimersAsync()
    expect(lastToast()).toMatchObject({ message: DELETE_REFERENCED, alert: true, bottom: 74 })
    expect(lastToast().action).toBeUndefined()
    expect(usePendingDelete.getState().hidden).toEqual([])
  })

  it('restores the doc when undo is tapped after the screen is gone', async () => {
    deleteWithUndo(doc)
    vi.advanceTimersByTime(UNDO_MS - 1)
    tapUndo()
    await vi.runAllTimersAsync()
    expect(remove).not.toHaveBeenCalled()
    expect(usePendingDelete.getState().hidden).toEqual([])
  })

  it('deletes once when the undo window ends, and keeps the row hidden until the list refetches', async () => {
    let refetched = () => {}
    invalidateQueries.mockReturnValue(new Promise<void>((r) => (refetched = r)))
    deleteWithUndo(doc)
    await vi.advanceTimersByTimeAsync(UNDO_MS)
    expect(remove).toHaveBeenCalledExactlyOnceWith('s1')
    expect(usePendingDelete.getState().hidden).toEqual(['s1'])
    refetched()
    await vi.runAllTimersAsync()
    expect(remove).toHaveBeenCalledTimes(1)
    expect(usePendingDelete.getState().hidden).toEqual([])
  })

  it('shows the doc again when the delete fails', async () => {
    remove.mockRejectedValue(new Error('offline'))
    deleteWithUndo(doc)
    await vi.runAllTimersAsync()
    expect(usePendingDelete.getState().hidden).toEqual([])
  })

  it('shows the failure alert whose retry deletes again', async () => {
    remove.mockRejectedValueOnce(new Error('offline'))
    deleteWithUndo(doc, 74)
    await vi.runAllTimersAsync()
    expect(alertFailure.mock.lastCall).toMatchObject([TEST_COPY.docDeleteFailed, DELETE_FAILED_BODY, { label: RETRY_LABEL }])
    alertFailure.mock.lastCall?.[2].onPress()
    await vi.runAllTimersAsync()
    expect(remove).toHaveBeenCalledTimes(2)
    expect(invalidateQueries).toHaveBeenCalledOnce()
  })

  it("keeps the next doc's undo on screen when the earlier delete fails, then shows the failure", async () => {
    remove.mockRejectedValueOnce(new Error('offline'))
    deleteWithUndo(doc)
    deleteWithUndo(other)
    await vi.advanceTimersByTimeAsync(0)
    expect(remove).toHaveBeenCalledExactlyOnceWith('s1')
    expect(lastToast()).toMatchObject({ message: TEST_COPY.docDeleted, action: { label: TEST_COPY.undo } })
    lastToast().action.onPress()
    expect(alertFailure.mock.lastCall?.[0]).toBe(TEST_COPY.docDeleteFailed)
    expect(usePendingDelete.getState().hidden).toEqual([])
    alertFailure.mock.lastCall?.[2].onPress()
    await vi.runAllTimersAsync()
    expect(remove).toHaveBeenLastCalledWith('s1')
    expect(remove).toHaveBeenCalledTimes(2)
  })

  it('shows a held failure once the next undo window ends', async () => {
    remove.mockRejectedValueOnce(new Error('offline'))
    deleteWithUndo(doc)
    deleteWithUndo(other)
    await vi.advanceTimersByTimeAsync(UNDO_MS - 1)
    expect(lastToast().action.label).toBe(TEST_COPY.undo)
    await vi.advanceTimersByTimeAsync(1)
    expect(alertFailure.mock.lastCall?.[0]).toBe(TEST_COPY.docDeleteFailed)
    expect(remove).toHaveBeenCalledTimes(2)
  })
})
