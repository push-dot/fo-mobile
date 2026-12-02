import { useLocalSearchParams } from 'expo-router'
import PushDocScreen from '@/screens/my/push-doc-screen'
import type { PushDocParams } from '@/shared/navigation/types'

const PushDoc = () => {
  const { id, jobId } = useLocalSearchParams<PushDocParams>()
  return <PushDocScreen id={id} jobId={jobId} />
}

export default PushDoc
