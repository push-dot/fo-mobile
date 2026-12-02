import { beforeEach, describe, expect, it, vi } from 'vitest'
import { TEST_COPY } from './constants'

const showChoiceModal = vi.hoisted(() => vi.fn())
vi.mock('expo-router', () => ({ router: { push: vi.fn() }, useIsFocused: () => true }))
vi.mock('react-native', () => ({ Alert: { alert: vi.fn() }, Animated: {}, PanResponder: {}, Platform: { OS: 'ios' } }))
vi.mock('@/shared/components', () => ({ TOAST_ABOVE: {}, askConfirm: vi.fn(), showActionSheet: vi.fn(), showToast: vi.fn() }))
vi.mock('@/shared/stores/toast-store', () => ({ showToast: vi.fn() }))
vi.mock('@/shared/dialogs/alert', () => ({ askConfirm: vi.fn() }))
vi.mock('@/shared/navigation', () => ({ showChoiceModal }))
vi.mock('@/shared/infrastructure', () => ({ API_MOCK: false, pickDocument: vi.fn() }))
vi.mock('@/features/auth', () => ({ useSessionUserId: vi.fn() }))
vi.mock('@/theme', () => ({ useThemePreference: vi.fn() }))
vi.mock('../api/fetchers', () => new Proxy({}, { has: (_, k) => k !== 'then', get: (_, k) => (k === 'then' ? undefined : vi.fn()) }))
vi.mock('../stores', () => ({ useDocDelete: vi.fn(), useDocImport: vi.fn(), usePendingDelete: vi.fn() }))

describe('showImportMenu', () => {
  beforeEach(() => showChoiceModal.mockClear())

  it('asks where the document comes from with two rows and no size or format line (UploadPick)', async () => {
    const { useImportMenu } = await import('../hooks')
    useImportMenu()()
    const request = showChoiceModal.mock.calls[0]![0]
    expect(request.title).toBe(TEST_COPY.importDoc)
    expect(request.message).toBeUndefined()
    expect(request.items.map((item: { label: string }) => item.label)).toEqual([TEST_COPY.pickFromFile, TEST_COPY.createInBotChat])
    expect(request.items.map((item: { chevron?: boolean }) => item.chevron)).toEqual([true, true])
  })
})
