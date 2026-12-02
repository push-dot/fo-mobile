export type ToastTone = 'success' | 'error'

export type ToastInput = {
  message: string
  action?: { label: string; onPress: () => void }
  tone?: ToastTone
  bottom?: number
  alert?: boolean
}

export type Toast = ToastInput & { id: number }

export type OpenSheet = { id: string; height: number }

export type ToastState = { current: Toast | null; queued: Toast[]; seq: number }

export type ToastHostsState = { hosts: string[] }

export type ToastSheetsState = { sheets: OpenSheet[] }
