import { searchHangul } from '@push/shared'
import { POPULAR_SKILL_COUNT, SKILL_CATALOG } from '../constants'
import type { SkillGroups } from '../types'

export const skillGroups = (selected: string[], trending: string[], profileSkills: string[], q: string): SkillGroups => ({
  found: q.trim() ? searchHangul(SKILL_CATALOG, q, (s) => [s]).map((r) => r.item) : [],
  mine: profileSkills.filter((s) => !selected.includes(s)),
  popular: trending.filter((s) => !selected.includes(s)).slice(0, POPULAR_SKILL_COUNT),
})
