import { useLocalSearchParams } from 'expo-router'
import { detailFrom } from '@/features/web-detail'
import ProfileDetailScreen from '@/screens/hub/profile-detail-screen'
import type { DetailParams } from '@/shared/navigation/types'

const Profile = () => {
  const { id, from } = useLocalSearchParams<DetailParams>()
  return <ProfileDetailScreen id={id} from={detailFrom(from)} />
}

export default Profile
