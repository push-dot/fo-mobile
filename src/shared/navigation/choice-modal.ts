import { router } from 'expo-router'
import { Keyboard } from 'react-native'
import { useChoiceModal } from './choice-store'
import { CHOICE_ROUTE } from './constants'
import type { ChoiceModalRequest } from './types'

export const showChoiceModal = (request: ChoiceModalRequest) => {
  Keyboard.dismiss()
  useChoiceModal.setState({ request })
  router.push(CHOICE_ROUTE)
}
