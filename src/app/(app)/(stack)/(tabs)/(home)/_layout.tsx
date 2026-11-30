import { Stack } from 'expo-router'
import { nativeHeaderOptions } from '@/shared/components'
import { tabStackScreens } from '@/shared/navigation/tab-stack-screens'
import { useColors } from '@/theme'

const TabStack = () => {
  const c = useColors()
  const bar = nativeHeaderOptions(c)
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={bar} />
      <Stack.Screen name="jobs" options={bar} />
      <Stack.Screen name="bookmarks" options={bar} />
      <Stack.Screen name="my-activity" options={bar} />
      <Stack.Screen name="section/[kind]" options={bar} />
      {tabStackScreens(bar)}
    </Stack>
  )
}

export default TabStack
