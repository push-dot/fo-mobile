import { create } from 'zustand'
import { readSecureNow } from '@/shared/infrastructure'
import { NOTICE_DISMISSED_KEY } from './constants'
import type { NoticeDismissState, PushOpenState } from './types'

export const usePushOpenStore = create<PushOpenState>(() => ({ handledId: null }))

export const useNoticeDismissStore = create<NoticeDismissState>(() => ({ dismissed: readSecureNow(NOTICE_DISMISSED_KEY) }))
