import { router, useLocalSearchParams } from 'expo-router'
import { useEffect } from 'react'
import { MaterialDetailPage, isMaterialKind } from '@/features/materials'
import type { MaterialDetailParams } from '@/shared/navigation/types'

const MaterialDetailScreen = () => {
  const { kind, id, for: forBot } = useLocalSearchParams<MaterialDetailParams>()
  const known = isMaterialKind(kind)
  useEffect(() => {
    if (!known) router.back()
  }, [known])
  return known ? <MaterialDetailPage kind={kind} id={id} forBot={forBot} /> : null
}

export default MaterialDetailScreen
