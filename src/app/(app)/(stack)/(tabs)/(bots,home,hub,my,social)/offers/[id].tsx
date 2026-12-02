import { useLocalSearchParams } from 'expo-router'
import { toOfferBox } from '@/features/my'
import OfferDetailScreen from '@/screens/my/offer-detail-screen'
import type { OfferParams } from '@/shared/navigation/types'

const OfferDetail = () => {
  const { id, box } = useLocalSearchParams<OfferParams>()
  return <OfferDetailScreen id={id} box={toOfferBox(box)} />
}

export default OfferDetail
