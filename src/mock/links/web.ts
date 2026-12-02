import { failMockApple, holdMockFit, setMockFitSoon, setMockFitThree, setMockWebPlan } from '../toggles'
import type { MockFlag } from '../types'

export const WEB_FLAGS: readonly MockFlag[] = [
  ['fit-comparing', () => holdMockFit(true)],
  ['fit-soon', () => setMockFitSoon(true)],
  ['plan-free', () => setMockWebPlan('FREE')],
  ['fit-three', () => setMockFitThree(true)],
  ['apple-fail', () => failMockApple(true)],
]
