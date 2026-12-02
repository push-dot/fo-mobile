import { Stack } from 'expo-router'
import { TAB_ROOTS, TAB_STACK_OPTIONS } from '@/screens/tabs/constants'
import { useTabStackScreens } from '@/screens/tabs/tab-stack-screens'

export const unstable_settings = { anchor: 'hub' }

const TabStack = () => <Stack screenOptions={TAB_STACK_OPTIONS}>{useTabStackScreens(TAB_ROOTS.hub)}</Stack>

export default TabStack
