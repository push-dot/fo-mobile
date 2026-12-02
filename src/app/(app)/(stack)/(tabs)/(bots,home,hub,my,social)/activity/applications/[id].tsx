import { useLocalSearchParams } from 'expo-router'
import ApplicationDetailScreen from '@/screens/my/application-detail-screen'
import type { IdParams } from '@/shared/navigation/types'

const ApplicationDetail = () => {
  const { id } = useLocalSearchParams<IdParams>()
  return <ApplicationDetailScreen id={id} />
}

export default ApplicationDetail
