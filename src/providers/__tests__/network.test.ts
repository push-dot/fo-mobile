import { onlineManager } from '@tanstack/react-query'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useToastStore } from '@/shared/stores/toast-store'
import { OFFLINE_TOAST } from '../constants'
import { handleNetworkState, isOnline } from '../network'

vi.mock('@react-native-community/netinfo', () => ({ default: { addEventListener: vi.fn(), configure: vi.fn() } }))

describe('isOnline', () => {
  it('is offline only when the device has no connection', () => {
    expect(isOnline({ isConnected: false })).toBe(false)
    expect(isOnline({ isConnected: true })).toBe(true)
    expect(isOnline({ isConnected: null })).toBe(true)
  })
})

describe('handleNetworkState', () => {
  beforeEach(() => {
    handleNetworkState({ isConnected: true })
    useToastStore.setState({ current: null, queued: [], seq: 0 })
  })

  it('keeps queries and mutations running when the connection exists but internet reachability is unknown or failed', () => {
    handleNetworkState({ isConnected: true, isInternetReachable: false } as never)
    expect(onlineManager.isOnline()).toBe(true)
    expect(useToastStore.getState().current).toBeNull()
  })

  it('pauses on losing the connection, says so once, and resumes when it returns', () => {
    handleNetworkState({ isConnected: false })
    handleNetworkState({ isConnected: false })
    expect(onlineManager.isOnline()).toBe(false)
    expect(useToastStore.getState().current?.message).toBe(OFFLINE_TOAST)
    expect(useToastStore.getState().seq).toBe(1)
    handleNetworkState({ isConnected: true })
    expect(onlineManager.isOnline()).toBe(true)
  })
})
