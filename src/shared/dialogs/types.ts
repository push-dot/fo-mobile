export type ConfirmRequest = {
  title: string
  body: string
  note?: string
  confirm: string
  cancel?: string
  danger?: boolean
  onConfirm: () => void
}

export type AlertAction = { label: string; onPress: () => void }
