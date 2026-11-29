import { router, useLocalSearchParams } from 'expo-router'
import { useEffect, useState } from 'react'
import {
  ProposalSheet,
  proposalSubtitle,
  useProfile,
  useSendOffer,
} from '@/features/hub'
import { Sheet, useSheetScrollMax } from '@/shared/components'
import { firstParam } from '@/shared/utility'

const ProposalSheetScreen = () => {
  const userId = firstParam(useLocalSearchParams<{ userId?: string }>().userId)
  const profile = useProfile(userId ?? '')
  const [message, setMessage] = useState('')
  const [error, setError] = useState<string | null>(null)
  const send = useSendOffer(userId ?? '', message, () => router.back(), setError)
  const p = profile.data
  const bound = useSheetScrollMax()

  useEffect(() => {
    if (!userId) router.back()
  }, [userId])

  if (!userId) return null

  return (
    <Sheet
      onLayout={bound.onSheetLayout}
      action={{
        label: '제안 보내기',
        onPress: () => send.mutate(),
        disabled: !message.trim() || send.isPending,
      }}
    >
      <ProposalSheet
        name={p?.displayName ?? ''}
        subtitle={p ? proposalSubtitle(p) : ''}
        message={message}
        maxHeight={bound.maxHeight}
        onScrollLayout={bound.onScrollLayout}
        error={error}
        onMessage={setMessage}
        onError={setError}
      />
    </Sheet>
  )
}

export default ProposalSheetScreen
