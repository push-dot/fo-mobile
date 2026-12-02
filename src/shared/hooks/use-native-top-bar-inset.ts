import { useHeaderHeight } from 'expo-router/react-navigation'
import { Platform } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export const useNativeTopBarInset = (fallback: number) => {
  const header = useHeaderHeight()
  const { top } = useSafeAreaInsets()
  return Platform.OS === 'ios' ? Math.max(header - top, 0) : fallback
}
