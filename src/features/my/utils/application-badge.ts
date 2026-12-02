import { stageBadge, workConditionLines, type ApplicationStage } from '@push/api-client'
import { stageSolid } from './stage-solid'
import type { WorkConditionsSource } from '../types'

export const applicationBadge = (stage: ApplicationStage) => ({ label: stageBadge(stage), solid: stageSolid(stage) })

export const postingConditions = (posting: WorkConditionsSource) => workConditionLines(posting.workConditions)
