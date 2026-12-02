import { ACTIVITY_SUB_DEFAULT, LEAD_FADE_DISTANCE, LEAD_FADE_STEPS, MY_TAB_DEFAULT, MY_TABS, ACTIVITY_SUBS } from '../constants'
import type { ActivitySub, MyTab } from '../types'

export const asMyTab = (t?: string): MyTab => MY_TABS.find((x) => x.key === t)?.key ?? MY_TAB_DEFAULT

export const asActivitySub = (s?: string): ActivitySub => ACTIVITY_SUBS.find((x) => x.key === s)?.key ?? ACTIVITY_SUB_DEFAULT

export const leadOpacity = (offsetY: number) => Math.round(Math.max(0, 1 - offsetY / LEAD_FADE_DISTANCE) * LEAD_FADE_STEPS) / LEAD_FADE_STEPS
