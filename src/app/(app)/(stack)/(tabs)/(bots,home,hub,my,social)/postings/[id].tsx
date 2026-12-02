import { useLocalSearchParams } from 'expo-router'
import { detailFrom } from '@/features/web-detail'
import PostingDetailScreen from '@/screens/jobs/posting-detail-screen'
import type { DetailParams } from '@/shared/navigation/types'

const Posting = () => {
  const { id, from } = useLocalSearchParams<DetailParams>()
  return <PostingDetailScreen id={id} from={detailFrom(from)} />
}

export default Posting
