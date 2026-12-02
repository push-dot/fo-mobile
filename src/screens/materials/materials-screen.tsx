import { useLocalSearchParams } from 'expo-router'
import { MaterialsModal } from '@/features/materials'
import type { ForParams } from '@/shared/navigation/types'

const MaterialsScreen = () => {
  const { for: forBot } = useLocalSearchParams<ForParams>()
  return <MaterialsModal forBot={forBot} />
}

export default MaterialsScreen
