import { useLocalSearchParams } from 'expo-router'
import { SendBotPage, isMaterialKind } from '@/features/materials'
import type { MaterialRef } from '@/shared/navigation/types'

const BotPickScreen = () => {
  const { kind, id } = useLocalSearchParams<MaterialRef>()
  return isMaterialKind(kind) && typeof id === 'string' ? <SendBotPage kind={kind} id={id} /> : null
}

export default BotPickScreen
