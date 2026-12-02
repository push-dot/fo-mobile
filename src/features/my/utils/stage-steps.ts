import type { ApplicationStage } from '@push/api-client'
import { DATE_PART_WIDTH, STEP_STAGES } from '../constants'
import { stageFlow } from './stage-flow'

const dot = (iso: string | null | undefined) => {
  if (!iso) return null
  const d = new Date(iso)
  return `${d.getMonth() + 1}.${String(d.getDate()).padStart(DATE_PART_WIDTH, '0')}`
}

export const stageSteps = (stage: string, appliedAt: string | null, entered: Partial<Record<ApplicationStage, string>> = {}) => {
  const { step, labels } = stageFlow(stage)
  return labels.map((label, i) => ({
    label,
    date: i > step ? null : i === 0 ? dot(appliedAt) : dot(STEP_STAGES[i]!.map((s) => entered[s]).filter(Boolean).sort()[0]),
    state: i < step ? 'done' : i === step ? 'now' : 'todo',
  }))
}
