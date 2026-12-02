import { router, useLocalSearchParams } from 'expo-router'
import { findQuickStart, QuickStartSheet } from '@/features/chat'
import type { KeyParams } from '@/shared/navigation/types'

const QuickStartRoute = () => {
  const { key } = useLocalSearchParams<KeyParams>()
  return <QuickStartSheet qs={findQuickStart(key)} onClose={() => router.back()} />
}

export default QuickStartRoute
