import { useLocalSearchParams } from 'expo-router'
import PostDetailScreen from '@/screens/social/post-detail-screen'
import type { IdParams } from '@/shared/navigation/types'

const Post = () => {
  const { id } = useLocalSearchParams<IdParams>()
  return <PostDetailScreen id={id} />
}

export default Post
