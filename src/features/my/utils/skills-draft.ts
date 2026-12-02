import { SKILL_CATALOG, MY_TEXT as T } from '../constants'
import { skillSuggestions } from './skill-suggestions'

export const hasSkill = (skills: readonly string[], s: string) => skills.some((x) => x.toLowerCase() === s.toLowerCase())

export const addSkill = (skills: string[], s: string) => {
  const v = s.trim()
  return v && !hasSkill(skills, v) ? [...skills, v] : skills
}

export const moveSkillEarlier = (skills: string[], i: number) =>
  i > 0 ? [...skills.slice(0, i - 1), skills[i]!, skills[i - 1]!, ...skills.slice(i + 1)] : skills

export const skillHits = (skills: readonly string[], q: string) =>
  q.trim()
    ? skillSuggestions(
        SKILL_CATALOG.filter((s) => !hasSkill(skills, s)),
        q,
      )
    : []

export const skillAddLabel = (skill: string) => `${skill}${T.skillAdd}`

export const mySkillsLabel = (count: number) => `${T.mySkills}${count}${T.unitCount}`
