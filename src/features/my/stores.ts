import { create } from 'zustand'
import type { CalendarDayState, DocDeleteState, DocImportState, PendingDeleteState } from './types'

export const useCalendarDay = create<CalendarDayState>(() => ({ day: new Date() }))

export const useDocImport = create<DocImportState>(() => ({ requested: false }))

export const useDocDelete = create<DocDeleteState>(() => ({ doc: null }))

export const usePendingDelete = create<PendingDeleteState>(() => ({ hidden: [] }))

export const setCalendarDay = (day: Date) => useCalendarDay.setState({ day })
