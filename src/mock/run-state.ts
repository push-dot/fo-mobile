import type { A2uiFrame } from '@push/api-client'
import type { MockScenario } from './types'

export const scenario = new Map<string, MockScenario>()

export const waiting = new Map<string, A2uiFrame>()

export const forgetRun = (id: string) => {
  waiting.delete(id)
  scenario.delete(id)
}
