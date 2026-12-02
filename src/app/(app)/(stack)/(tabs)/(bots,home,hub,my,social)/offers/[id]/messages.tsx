import { useLocalSearchParams } from 'expo-router'
import { toOfferBox } from '@/features/my'
import OfferMessagesScreen from '@/screens/my/offer-messages-screen'
import type { OfferParams } from '@/shared/navigation/types'

const OfferMessages = () => {
  const { id, box } = useLocalSearchParams<OfferParams>()
  return <OfferMessagesScreen id={id} box={toOfferBox(box)} />
}

export default OfferMessages
