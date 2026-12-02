import { useLocalSearchParams } from 'expo-router'
import DocRenameScreen from '@/screens/my/doc-rename-screen'
import type { IdParams } from '@/shared/navigation/types'

const DocRenameRoute = () => {
  const { id } = useLocalSearchParams<IdParams>()
  return <DocRenameScreen id={id} />
}

export default DocRenameRoute
