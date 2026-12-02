import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SEARCH_DEBOUNCE_MS } from './constants'
import { TEST_COPY } from './__tests__/constants'
import type { Cleanup } from './__tests__/types'

const h = vi.hoisted(() => ({ slots: [] as unknown[], deps: [] as unknown[][], cleanups: [] as Cleanup[], s: 0, e: 0 }))
vi.mock('./api/hooks', () => ({}))
vi.mock('./stores', () => ({}))
vi.mock('react', () => ({
  useState: (init: unknown) => {
    const i = h.s++
    if (!(i in h.slots)) h.slots[i] = init
    return [h.slots[i], (v: unknown) => (h.slots[i] = v)]
  },
  useEffect: (fn: () => Cleanup, deps: unknown[]) => {
    const i = h.e++
    if (h.deps[i]?.every((d, k) => Object.is(d, deps[k]))) return
    h.cleanups[i]?.()
    h.deps[i] = deps
    h.cleanups[i] = fn()
  },
}))

const { useSearchQuery } = await import('./hooks')

const run = (hook: typeof useSearchQuery) => {
  h.s = 0
  h.e = 0
  return hook()
}
const render = () => run(useSearchQuery)
const type = (t: string) => {
  render().setText(t)
  return render()
}

beforeEach(() => {
  vi.useFakeTimers()
  Object.assign(h, { slots: [], deps: [], cleanups: [] })
})
afterEach(() => vi.useRealTimers())

describe('useSearchQuery', () => {
  it('runs typed text only after the debounce, trimmed', () => {
    expect(type(TEST_COPY.kakaoPadded).q).toBe('')
    vi.advanceTimersByTime(SEARCH_DEBOUNCE_MS - 1)
    expect(render().q).toBe('')
    vi.advanceTimersByTime(1)
    expect(render().q).toBe(TEST_COPY.kakao)
  })

  it('restarts the wait on each keystroke', () => {
    type(TEST_COPY.ka)
    vi.advanceTimersByTime(SEARCH_DEBOUNCE_MS - 50)
    type(TEST_COPY.kaka)
    vi.advanceTimersByTime(SEARCH_DEBOUNCE_MS - 50)
    expect(render().q).toBe('')
    vi.advanceTimersByTime(50)
    expect(render().q).toBe(TEST_COPY.kaka)
  })

  it('runs a tapped term at once', () => {
    render().search(TEST_COPY.tossTrailing)
    expect(render()).toMatchObject({ text: TEST_COPY.tossTrailing, q: TEST_COPY.toss })
  })

  it('clears the query without the typing wait', () => {
    render().search(TEST_COPY.toss)
    type('')
    vi.advanceTimersByTime(0)
    expect(render().q).toBe('')
  })
})
