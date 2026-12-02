import { useLocalSearchParams } from 'expo-router'
import DocViewerScreen from '@/screens/my/doc-viewer-screen'
import type { IdParams } from '@/shared/navigation/types'

const Doc = () => {
  const { id } = useLocalSearchParams<IdParams>()
  return <DocViewerScreen id={id} />
}

export default Doc
