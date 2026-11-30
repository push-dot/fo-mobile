import { Stack } from 'expo-router'
import { nativeHeaderOptions } from '@/shared/components'
import { tabStackScreens } from '@/shared/navigation/tab-stack-screens'
import { useColors } from '@/theme'

export const unstable_settings = { anchor: 'social' }

const TabStack = () => {
  const c = useColors()
  const bar = nativeHeaderOptions(c)
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="social" options={bar} />
      {tabStackScreens(bar)}
    </Stack>
  )
}

export default TabStack
