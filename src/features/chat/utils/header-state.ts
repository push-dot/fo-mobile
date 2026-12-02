import { CREDIT_BANNER_COPY, QUEUE_BUSY_CODE, UPLOAD_ERROR_CODE } from '../constants'
import type { ChatItem, CreditBannerInfo, CreditBannerInput, HeaderLight, HeaderLightInput } from '../types'

export const headerLightOf = (input: HeaderLightInput): HeaderLight =>
  input.creditsOut ? 'limit' : input.failed || input.attention ? 'error' : input.unseenBotMessages > 0 ? 'new' : 'none'

const failedItem = (item: ChatItem) =>
  item.type === 'error'
    ? item.code !== UPLOAD_ERROR_CODE && item.code !== QUEUE_BUSY_CODE
    : item.type === 'tool'
      ? item.state === 'err' && !!item.error
      : item.type === 'notice' && item.notice.kind !== 'stopped'

export const turnFailed = (items: readonly ChatItem[]) => items.slice(items.findLastIndex((item) => item.type === 'user') + 1).some(failedItem)

export const unseenBotMessages = (items: readonly ChatItem[], seenId: string | undefined) => {
  const at = seenId === undefined ? -1 : items.findIndex((item) => item.id === seenId)
  if (seenId !== undefined && at < 0) return 0
  return items.slice(at + 1).filter((item) => item.type === 'agentText').length
}

export const bannerText = (banner: CreditBannerInfo) => banner.lines.join('\n')

const monthDay = (at: Date) => `${at.getMonth() + 1}${CREDIT_BANNER_COPY.month} ${at.getDate()}${CREDIT_BANNER_COPY.day}`

export const creditBanner = (input: CreditBannerInput): CreditBannerInfo | null => {
  const first = CREDIT_BANNER_COPY.spent
  if (input.plan === undefined) return { lines: [first], action: null }
  if (input.plan === 'ULTRA') return { lines: [first], action: input.paymentsEnabled ? 'credits' : null }
  const lines = input.refillAt ? [first, `${monthDay(input.refillAt)}${CREDIT_BANNER_COPY.refill}`] : [first]
  return { lines, action: input.paymentsEnabled ? 'plan' : null }
}
