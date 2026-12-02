import type { Settings } from '@push/api-client'
import { CAREER_ROW_LABEL, CONTACT_ROW_LABEL, HIDE_COMPANY_FALLBACK, MY_TEXT as T } from '../constants'

export const hideCompanyLabel = (company: string) => `${company || HIDE_COMPANY_FALLBACK}${T.hideFrom}`
export const careerRowLabel = (key: Settings['careerStatusVisibility']) => CAREER_ROW_LABEL[key]
export const contactRowLabel = (key: Settings['contactVisibility']) => CONTACT_ROW_LABEL[key === 'everyone' ? 'everyone' : 'accepted']
export const toneRowLabel = (label: string) => `${T.tone}${label}`
export const themeRowLabel = (label: string) => `${label}${T.theme}`
