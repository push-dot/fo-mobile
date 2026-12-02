import { router, useLocalSearchParams } from 'expo-router'
import { useState } from 'react'
import { StyleSheet } from 'react-native-unistyles'
import {
  counterpart,
  ListSkeleton,
  OFFER_REPLY_COPY,
  OFFER_REPLY_MAX,
  offerReplyPlaceholder,
  RETRY_LABEL,
  useOffer,
  useOfferDecision,
} from '@/features/my'
import { Sheet, TextField } from '@/shared/components'
import { OFFER_REPLY_SHEET_SCREEN_LAYOUT } from './constants'
import type { IdParams } from '@/shared/navigation/types'

const OfferReplySheetScreen = () => {
  const { id } = useLocalSearchParams<IdParams>()
  const [reply, setReply] = useState('')
  const offer = useOffer(id)
  const { accept } = useOfferDecision(id, reply, () => router.back())
  const o = offer.data
  if (!o)
    return (
      <Sheet
        title={OFFER_REPLY_COPY.title}
        action={offer.isPending ? undefined : { label: RETRY_LABEL, onPress: () => void offer.refetch() }}
      >
        {offer.isPending ? <ListSkeleton count={OFFER_REPLY_SHEET_SCREEN_LAYOUT.listSkeletonCount} /> : null}
      </Sheet>
    )
  const who = counterpart(o, 'received')
  return (
    <Sheet
      title={OFFER_REPLY_COPY.title}
      description={OFFER_REPLY_COPY.description}
      action={{
        label: accept.isPending ? OFFER_REPLY_COPY.sending : OFFER_REPLY_COPY.send,
        onPress: () => accept.mutate(),
        pending: accept.isPending,
      }}
    >
      <TextField
        accessibilityLabel={OFFER_REPLY_COPY.field}
        multiline
        maxLength={OFFER_REPLY_MAX}
        value={reply}
        onChangeText={setReply}
        editable={!accept.isPending}
        style={styles.reply}
        placeholder={offerReplyPlaceholder(who.displayName)}
      />
    </Sheet>
  )
}

const styles = StyleSheet.create({
  reply: { minHeight: OFFER_REPLY_SHEET_SCREEN_LAYOUT.replyMinHeight },
})

export default OfferReplySheetScreen
