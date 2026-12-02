import { COMPANY_QUICK_STARTS, QUICK_STARTS } from '../constants'
import type { BotKind, Chip } from '../types'

const CHIPS: Record<BotKind, () => Chip[]> = {
  push: () => QUICK_STARTS,
  company: () => COMPANY_QUICK_STARTS.flatMap((key) => QUICK_STARTS.filter((item) => item.key === key)),
}

export const quickStartsFor = (kind: BotKind): Chip[] => CHIPS[kind]()
