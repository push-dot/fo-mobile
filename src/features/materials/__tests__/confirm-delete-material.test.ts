import { TEST_COPY } from './constants'
import { CANCEL_LABEL, DELETE_CONFIRM } from '../constants'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Material } from '../types'

const h = vi.hoisted(() => ({ remove: vi.fn(), restore: vi.fn(), alert: vi.fn(), toast: vi.fn() }))
vi.mock('react-native', () => ({ Alert: { alert: h.alert }, useWindowDimensions: vi.fn() }))
vi.mock('react-native-safe-area-context', () => ({ useSafeAreaInsets: vi.fn() }))
vi.mock('expo-router', () => ({ router: {}, useNavigation: vi.fn() }))
vi.mock('@/shared/components', () => ({ showToast: h.toast }))
vi.mock('@/shared/stores/toast-store', () => ({ showToast: h.toast }))
vi.mock('@/shared/infrastructure', () => ({ openUrl: vi.fn() }))
vi.mock('@/features/my', () => ({}))
vi.mock('@/features/chat', () => ({}))
vi.mock('@/features/bots', () => ({}))
vi.mock('../api/hooks', () => ({ useDeleteMaterial: () => h.remove, useRestoreMaterial: () => h.restore }))

const { useConfirmDeleteMaterial } = await import('../hooks')

const file = { kind: 'file', id: 'f1', title: TEST_COPY.resumePdf } as unknown as Material

describe('useConfirmDeleteMaterial', () => {
  beforeEach(() => vi.clearAllMocks())

  it('asks in a native alert and deletes only after the delete button', async () => {
    h.remove.mockResolvedValue(undefined)
    useConfirmDeleteMaterial(0)(file)
    expect(h.remove).not.toHaveBeenCalled()
    const buttons = h.alert.mock.calls[0]![2] as { text: string; onPress?: () => void }[]
    expect(buttons.map((b) => b.text)).toEqual([CANCEL_LABEL, DELETE_CONFIRM])
    buttons[1]!.onPress!()
    await vi.waitFor(() => expect(h.toast).toHaveBeenCalled())
    expect(h.remove).toHaveBeenCalledWith('file', 'f1')
  })

  it('cancel deletes nothing', () => {
    useConfirmDeleteMaterial(0)(file)
    const buttons = h.alert.mock.calls[0]![2] as { text: string; onPress?: () => void }[]
    buttons[0]!.onPress?.()
    expect(h.remove).not.toHaveBeenCalled()
  })
})
