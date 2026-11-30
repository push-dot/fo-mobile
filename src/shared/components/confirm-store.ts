import { Alert } from 'react-native'

export type ConfirmRequest = {
  title: string
  body: string
  note?: string
  confirm: string
  cancel?: string
  danger?: boolean
  onConfirm: () => void
}

export const alertFailure = (title: string, body?: string, retry?: { label: string; onPress: () => void }) =>
  Alert.alert(title, body, [{ text: '닫기', style: 'cancel' }, ...(retry ? [{ text: retry.label, onPress: retry.onPress }] : [])])

export const askConfirm =(request: ConfirmRequest) =>
  Alert.alert(request.title, [request.body, request.note].filter(Boolean).join('\n\n'), [
    { text: request.cancel ?? '취소', style: 'cancel' },
    { text: request.confirm, style: request.danger ? 'destructive' : 'default', onPress: request.onConfirm },
  ])
