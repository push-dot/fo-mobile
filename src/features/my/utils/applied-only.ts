import type { Application } from '@push/api-client'
import { NOT_SENT_STAGES } from '../constants'

export const appliedOnly = (list: Application[]) => list.filter((a) => a.appliedAt != null || !NOT_SENT_STAGES.has(a.stage))
