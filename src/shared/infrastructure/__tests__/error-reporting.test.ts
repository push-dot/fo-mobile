import { Observe } from 'expo-observe'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { installErrorReporting, reportError } from '../error-reporting'

vi.mock('expo-observe', () => ({ Observe: { reportError: vi.fn(), configure: vi.fn() } }))

const reported = () => vi.mocked(Observe.reportError).mock.calls.map(([error]) => error as Error)

describe('reportError', () => {
  beforeEach(() => vi.clearAllMocks())

  it('sends the name and a message without personal data, with the frames untouched', () => {
    const error = new TypeError('cannot send to 010-1234-5678')
    error.stack = 'TypeError: cannot send to 010-1234-5678\n    at send (index.bundle:1:20)'
    reportError(error)
    const [sent] = reported()
    expect(sent?.name).toBe('TypeError')
    expect(sent?.message).toBe('cannot send to [number]')
    expect(sent?.stack).toBe('TypeError: cannot send to [number]\n    at send (index.bundle:1:20)')
  })

  it('stringifies and cleans a non-Error value', () => {
    reportError('user a@b.com failed')
    expect(reported()[0]?.message).toBe('user [email] failed')
  })
})

describe('installErrorReporting', () => {
  it('turns off the automatic handler and the network traces, and reports through its own', () => {
    const previous = vi.fn()
    let handler: (error: unknown, isFatal?: boolean) => void = () => undefined
    vi.stubGlobal('ErrorUtils', { getGlobalHandler: () => previous, setGlobalHandler: (next: typeof handler) => (handler = next) })
    installErrorReporting()
    expect(Observe.configure).toHaveBeenCalledWith({ errorHandlingEnabled: false, networkTraces: false })
    const error = new Error('mail me at a@b.com')
    handler(error, true)
    expect(reported().at(-1)?.message).toBe('mail me at [email]')
    expect(previous).toHaveBeenCalledWith(error, true)
  })
})
