import { router, useLocalSearchParams } from 'expo-router'
import MaterialPickerScreen from '@/screens/chat/material-picker-screen'
import type { BotParams } from '@/shared/navigation/types'

const MaterialPicker = () => {
  const { bot } = useLocalSearchParams<BotParams>()
  return <MaterialPickerScreen bot={bot} onClose={() => router.back()} />
}

export default MaterialPicker
