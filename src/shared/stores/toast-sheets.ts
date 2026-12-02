import { create } from 'zustand'
import { clearToasts } from './toast-store'
import type { OpenSheet, ToastSheetsState } from './types'

export const useToastSheets = create<ToastSheetsState>(() => ({ sheets: [] }))

const putSheet = (sheets: OpenSheet[], id: string, height?: number) =>
  sheets.some((x) => x.id === id) ? sheets.map((x) => (x.id === id && height !== undefined ? { id, height } : x)) : [...sheets, { id, height: height ?? 0 }]

export const mountSheet = (id: string, os: string) => {
  if (os === 'android') clearToasts()
  useToastSheets.setState((s) => ({ sheets: putSheet(s.sheets, id) }))
  return () => useToastSheets.setState((s) => ({ sheets: s.sheets.filter((x) => x.id !== id) }))
}

export const sizeSheet = (id: string, height: number) => useToastSheets.setState((s) => ({ sheets: putSheet(s.sheets, id, height) }))

export const topSheet = (s: ToastSheetsState) => s.sheets.at(-1)?.height ?? 0
