import type { QsInput } from '../types'
import { quickStartOf, startQuickStart } from './quick-start-start'

const NO_INPUT: QsInput = { picked: [], url: '', chips: [], option: false, task: '', custom: '' }

export const instantRun = (key: string) => {
  const qs = quickStartOf(key)
  return qs?.instant ? (startQuickStart(qs, NO_INPUT) ?? null) : null
}
