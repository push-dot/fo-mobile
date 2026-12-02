import { describe, expect, it } from 'vitest'
import { HOLD_FIT_SCRIPT, SOON_FIT_SCRIPT } from '../detail-scripts'

describe('mock fit hold script (JobFit)', () => {
  const delays: number[] = []
  let stack = ''
  const win = { setTimeout: (_f: unknown, ms: number) => void delays.push(ms) }
  const FakeError = class {
    constructor() {
      return { stack }
    }
  } as unknown as ErrorConstructor
  new Function('window', 'Error', HOLD_FIT_SCRIPT)(win, FakeError)

  it('waits 60 s for a zero-delay timer set from fit-card.tsx', () => {
    delays.length = 0
    stack = 'anonymous@\n@http://localhost:5174/src/pages/posting/fit-card.tsx:41:30\nloadMockFit@http://localhost:5174/src/pages/posting/fit-card.tsx:40:9'
    win.setTimeout(() => undefined, 0)
    expect(delays).toEqual([60000])
  })

  it('leaves timers set by other files, or with a delay, alone', () => {
    delays.length = 0
    stack = 'anonymous@\n@http://localhost:5174/src/shared/api/mock-loader.ts:9:5\nloadMock@http://localhost:5174/src/shared/api/mock-loader.ts:5:3\nloadMockFit@http://localhost:5174/src/pages/posting/fit-card.tsx:40:9'
    win.setTimeout(() => undefined, 0)
    stack = 'anonymous@\n@http://localhost:5174/src/pages/posting/fit-card.tsx:41:30'
    win.setTimeout(() => undefined, 250)
    expect(delays).toEqual([0, 250])
  })
})

describe('soon fit script', () => {
  it('imports fo-web mock from the page origin and makes the fit score throw', async () => {
    const mockFit = { score: 6.9 }
    const imports: string[] = []
    const win = { location: { origin: 'http://localhost:5174' } }
    new Function('location', 'Object', 'importModule', SOON_FIT_SCRIPT.replace('import(', 'importModule('))(win.location, Object, (url: string) => {
      imports.push(url)
      return Promise.resolve({ mockFit })
    })
    await Promise.resolve()
    await Promise.resolve()
    expect(imports).toEqual(['http://localhost:5174/src/shared/api/mock.ts'])
    expect(() => mockFit.score).toThrow('mock fit soon')
  })
})
