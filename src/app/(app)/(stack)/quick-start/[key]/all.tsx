import { router, useLocalSearchParams } from 'expo-router'
import { findQuickStart, QuickStartSheet } from '@/features/chat'
import type { KeyParams } from '@/shared/navigation/types'

const QuickStartAllRoute = () => {
  const { key } = useLocalSearchParams<KeyParams>()
  return <QuickStartSheet qs={findQuickStart(key)} onClose={() => router.back()} all />
}

export default QuickStartAllRoute
