import { STAGE_FLOW, STAGE_FLOW_START, STAGE_LABELS } from '../constants'

export const stageFlow = (stage: string) => ({ ...(STAGE_FLOW[stage] ?? STAGE_FLOW_START), labels: STAGE_LABELS })
