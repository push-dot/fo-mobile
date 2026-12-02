import { CAREER_DELETE_FALLBACK, MY_TEXT as T } from '../constants'
import type { CareerName } from '../types'

export const careerDeleteBody = (career: CareerName) => {
  const name = [career.company.trim(), career.role.trim()].filter(Boolean).join(' · ')
  return `${name || CAREER_DELETE_FALLBACK}${T.careerDeleteBody}`
}
