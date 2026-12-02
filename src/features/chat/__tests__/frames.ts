import { lazyIterable } from '@/shared/infrastructure/lazy-iterable'
import type { ScriptStep } from './types'

export const scripted = <T>(...steps: ScriptStep<T>[]): AsyncIterable<T> =>
  lazyIterable<T>(() => {
    const queue = [...steps]
    return {
      step: async (emit) => {
        const next = queue.shift()
        if (!next) return false
        if ('wait' in next) await next.wait()
        else emit(next.value)
        return true
      },
    }
  })

export const framesOf = <T>(...items: T[]) => scripted<T>(...items.map((value) => ({ value })))

export const hang = () => new Promise<never>(() => undefined)
