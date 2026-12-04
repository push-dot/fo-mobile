import { formatMonth } from '@/shared/utils'
import { MY_TEXT as T } from '../constants'

export const monthTitle = (month: Date) => formatMonth(month)
export const dayCellLabel = (title: string, count: number) => (count ? T.dayCell(title, count) : title)
export const offersLabel = (unread: number, fallback: string) => (unread ? T.receivedOffers(unread) : fallback)
export const scoreLabel = (score: string) => T.score(score)
export const fitScoreLabel = (score: string) => T.fitScore(score)
export const blockTitle = (name: string) => T.blockConfirm(name)
