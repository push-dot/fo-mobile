import { MY_TEXT as T } from '../constants'

export const monthTitle = (month: Date) => `${month.getFullYear()}${T.year} ${month.getMonth() + 1}${T.month}`
export const dayCellLabel = (title: string, count: number) => `${title}${count ? `${T.calendarCount}${count}${T.unitCount}` : ''}`
export const offersLabel = (unread: number, fallback: string) => (unread ? `${T.receivedOffers}${unread}${T.unitCount}` : fallback)
export const scoreLabel = (score: string) => `${score}${T.unitScore}`
export const fitScoreLabel = (score: string) => `${T.fitScore}${score}${T.unitScore}`
export const blockTitle = (name: string) => `${name}${T.blockConfirm}`
