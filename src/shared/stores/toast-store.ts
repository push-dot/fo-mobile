import { create } from 'zustand'
import { TOAST_MS } from '@/shared/components/constants'
import type { ToastInput, ToastState } from './types'

export const useToastStore = create<ToastState>(() => ({ current: null, queued: [], seq: 0 }))

const keepsUndo = (toast: ToastInput) => !!toast.action && toast.tone !== 'error' && !toast.alert

const failureToast = (toast: ToastInput) => toast.tone === 'error' || !!toast.alert

export const showToast = (toast: ToastInput) => {
  const next = { ...toast, id: useToastStore.getState().seq + 1 }
  useToastStore.setState((s) => {
    if (s.current && keepsUndo(s.current) && failureToast(toast)) return { seq: next.id, queued: [...s.queued, next] }
    return { seq: next.id, current: next, queued: s.queued }
  })
  return next.id
}

export const toastLive = (s: ToastState, id: number) => s.current?.id === id || s.queued.some((t) => t.id === id)

export const useToastLive = (id: number | null) => useToastStore((s) => id != null && toastLive(s, id))

export const hideToast = (id: number) =>
  useToastStore.setState((s) => {
    if (s.current?.id === id) {
      const [next, ...queued] = s.queued
      return { current: next ?? null, queued }
    }
    if (!s.queued.some((item) => item.id === id)) return s
    return { queued: s.queued.filter((item) => item.id !== id) }
  })

export const clearToasts = () => useToastStore.setState({ current: null, queued: [] })

export const toastDuration = (toast: ToastInput) => (toast.action ? TOAST_MS.action : TOAST_MS.plain)
