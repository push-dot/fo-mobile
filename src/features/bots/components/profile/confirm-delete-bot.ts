import { Alert } from 'react-native'
import { CANCEL_LABEL, DELETE_ACTION, DELETE_BODY, deleteTitle } from './profile-rows'

export const confirmDeleteBot = (name: string, onDelete: () => void) =>
  Alert.alert(deleteTitle(name), DELETE_BODY, [
    { text: CANCEL_LABEL, style: 'cancel' },
    { text: DELETE_ACTION, style: 'destructive', onPress: onDelete },
  ])
