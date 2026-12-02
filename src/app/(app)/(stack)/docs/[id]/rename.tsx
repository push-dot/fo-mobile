import { useLocalSearchParams } from 'expo-router'
import DocRenameScreen from '@/screens/my/doc-rename-screen'
import type { IdParams } from '@/shared/navigation/types'

const FileRenameRoute = () => {
  const { id } = useLocalSearchParams<IdParams>()
  return <DocRenameScreen id={id} source />
}

export default FileRenameRoute
