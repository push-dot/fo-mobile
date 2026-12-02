import { Alert } from 'react-native'
import { CANCEL_LABEL, CLOSE_LABEL } from '@/shared/components/constants'
import type { AlertAction, ConfirmRequest } from './types'

export const alertFailure = (title: string, body?: string, retry?: AlertAction) =>
  Alert.alert(title, body, [{ text: CLOSE_LABEL, style: 'cancel' }, ...(retry ? [{ text: retry.label, onPress: retry.onPress }] : [])])

export const askConfirm = (request: ConfirmRequest) =>
  Alert.alert(request.title, [request.body, request.note].filter(Boolean).join('\n\n'), [
    { text: request.cancel ?? CANCEL_LABEL, style: 'cancel' },
    { text: request.confirm, style: request.danger ? 'destructive' : 'default', onPress: request.onConfirm },
  ])
