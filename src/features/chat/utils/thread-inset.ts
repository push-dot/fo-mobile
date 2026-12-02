import { THREAD_GAPS } from '../constants'

export const threadBottomGap = (keyboard: number) => (keyboard ? THREAD_GAPS.keyboard : THREAD_GAPS.idle)
