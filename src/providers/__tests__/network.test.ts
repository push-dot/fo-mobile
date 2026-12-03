import { describe, expect, it, vi } from 'vitest'
import { isOnline } from '../network'

vi.mock('@react-native-community/netinfo', () => ({ default: { addEventListener: vi.fn() } }))

describe('isOnline', () => {
  it('is offline only when the device says so', () => {
    expect(isOnline({ isConnected: false, isInternetReachable: false })).toBe(false)
    expect(isOnline({ isConnected: true, isInternetReachable: false })).toBe(false)
    expect(isOnline({ isConnected: true, isInternetReachable: true })).toBe(true)
  })

  it('treats an unknown reachability as online so the first request is not blocked', () => {
    expect(isOnline({ isConnected: true, isInternetReachable: null })).toBe(true)
    expect(isOnline({ isConnected: null, isInternetReachable: null })).toBe(true)
  })
})
