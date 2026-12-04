export const LOCALES = ['ko', 'en'] as const
export const DEFAULT_LOCALE = 'ko'

export const EN_CATALOG_LABELS: Record<string, string> = {
  dev: 'Engineering',
  data: 'Data',
  design: 'Design',
  plan: 'Product',
  marketing: 'Marketing',
  sales: 'Sales',
  hr: 'HR',
  ops: 'Operations',
}

export const EN_CAREER_YEAR_LABELS: Record<string, string> = { '0': 'Entry level', '1-3': '1–3 yrs', '4-6': '4–6 yrs', '7-9': '7–9 yrs', '10+': '10+ yrs' }

export const EN_EMPLOYMENT_LABELS: Record<string, string> = { full_time: 'Full-time', contract: 'Contract', intern: 'Internship', freelance: 'Freelance', dispatch: 'Agency' }

export const EN_CAREER_STATUS_LABELS: Record<string, string> = { satisfied: 'Happy where I am', seeking: 'Looking for a job', feedback: 'Want profile feedback' }

export const EN_CAREER_STATUS_SHORT_LABELS: Record<string, string> = { satisfied: 'Not looking', seeking: 'Looking', feedback: 'Feedback' }

export const EN_POST_CATEGORY_LABELS: Record<string, string> = {
  null: 'All',
  work: 'Work life',
  dev: 'Engineering',
  daily: 'Daily life',
  career: 'Career',
  talk: 'Chat',
  coffeechat: 'Coffee chat',
  marketing: 'Marketing & ads',
}
