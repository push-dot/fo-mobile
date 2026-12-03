import { Observe } from 'expo-observe'
import { describe, expect, it, vi } from 'vitest'
import { reportError } from '../error-reporting'

vi.mock('expo-observe', () => ({ Observe: { reportError: vi.fn() } }))

describe('reportError', () => {
  it('hands the caught value to Expo Observe', () => {
    const error = new Error('boom')
    reportError(error)
    expect(Observe.reportError).toHaveBeenCalledExactlyOnceWith(error)
  })
})
