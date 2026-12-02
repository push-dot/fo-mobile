import { FIT_LOW, FIT_OPEN_PLANS, FIT_PARTS, FIT_SCALE } from '../constants'
import type { AppliedFit, ApplicationDetail } from '../types'
import { fitTen } from './fit-ten'

export const appliedFit = (listScore: number | null | undefined, fit: ApplicationDetail['fit']): AppliedFit | null => {
  if (!fit) {
    const score = fitTen(listScore)
    return score ? { score, parts: [], weakness: null } : null
  }
  const open = (FIT_OPEN_PLANS as readonly string[]).includes(fit.plan)
  return {
    score: fit.fitScore.toFixed(1),
    parts: open
      ? FIT_PARTS.map(([key, label]) => ({ label, value: fit.parts[key].toFixed(1), pct: fit.parts[key] * FIT_SCALE, low: fit.parts[key] < FIT_LOW }))
      : [],
    weakness: open && fit.topGap ? fit.topGap : null,
  }
}
