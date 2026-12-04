import { Observe } from 'expo-observe'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { REDACTION_FAILED } from '../constants'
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
  const install = () => {
    const previous = vi.fn()
    let handler: (error: unknown, isFatal?: boolean) => void = () => undefined
    vi.stubGlobal('ErrorUtils', { getGlobalHandler: () => previous, setGlobalHandler: (next: typeof handler) => (handler = next) })
    installErrorReporting()
    return { previous, handle: (error: unknown, isFatal?: boolean) => handler(error, isFatal) }
  }

  it('keeps Observe recording unhandled errors, with its own handler running last', () => {
    install()
    expect(Observe.configure).toHaveBeenCalledWith({ networkTraces: false })
  })

  it.each([true, false])('hands the previous handler a clean error and keeps isFatal=%s', (isFatal) => {
    const { previous, handle } = install()
    handle(new Error('mail me at a@b.com'), isFatal)
    expect(previous).toHaveBeenCalledOnce()
    const [error, fatal] = previous.mock.calls[0] as [Error, boolean]
    expect(error.message).toBe('mail me at [email]')
    expect(fatal).toBe(isFatal)
  })

  it('cleans a thrown string too', () => {
    const { previous, handle } = install()
    handle('call 010-1234-5678', true)
    expect((previous.mock.calls[0]?.[0] as Error).message).toBe('call [number]')
  })

  it('still calls the previous handler when cleaning the error throws', () => {
    const { previous, handle } = install()
    const hostile = Object.defineProperty(new Error('x'), 'message', {
      get: () => {
        throw new Error('getter')
      },
    })
    expect(() => handle(hostile, true)).not.toThrow()
    expect(previous).toHaveBeenCalledOnce()
    expect(previous.mock.calls[0]?.[1]).toBe(true)
    expect((previous.mock.calls[0]?.[0] as Error).message).toBe(REDACTION_FAILED)
  })
})
