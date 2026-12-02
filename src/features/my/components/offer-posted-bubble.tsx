import { router } from 'expo-router'
import { postingPath } from '@/shared/navigation/routes'
import { postingSentLine } from '../utils'
import ThreadBubble from './thread-bubble'
import type { OfferPostedBubbleProps } from '../types'

const OfferPostedBubble = ({ offer: o, meId }: OfferPostedBubbleProps) =>
  o.posting ? (
    <ThreadBubble
      body={postingSentLine(o.sender.displayName)}
      mine={o.sender.id === meId}
      posting={{ title: o.posting.title, company: o.posting.company, onPress: () => router.push(postingPath(o.posting!.id)) }}
    />
  ) : null

export default OfferPostedBubble
