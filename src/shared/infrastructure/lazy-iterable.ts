import type { LazyIterableState, LazySource } from './types'

export const lazyIterable = <T>(open: () => LazySource<T>): AsyncIterable<T> => ({
  [Symbol.asyncIterator]: () => {
    const queue: T[] = []
    const state: LazyIterableState<T> = { done: false }
    const emit = (value: T) => {
      queue.push(value)
    }
    const started = () => (state.run ??= open())
    return {
      next: async (): Promise<IteratorResult<T>> => {
        while (!queue.length && !state.done) {
          try {
            state.done = !(await started().step(emit))
          } catch (err) {
            state.done = true
            throw err
          }
        }
        return queue.length ? { done: false, value: queue.shift()! } : { done: true, value: undefined }
      },
      return: async (): Promise<IteratorResult<T>> => {
        const open = !state.done && state.run
        state.done = true
        queue.length = 0
        if (open) await open.close?.()
        return { done: true, value: undefined }
      },
    }
  },
})

export const tapIterable = <T>(source: AsyncIterable<T>, see: (value: T) => void) =>
  lazyIterable<T>(() => {
    const it = source[Symbol.asyncIterator]()
    return {
      step: async (emit) => {
        const r = await it.next()
        if (r.done) return false
        see(r.value)
        emit(r.value)
        return true
      },
      close: () => it.return?.(),
    }
  })

export const emptyIterable = <T>() => lazyIterable<T>(() => ({ step: async () => false }))
