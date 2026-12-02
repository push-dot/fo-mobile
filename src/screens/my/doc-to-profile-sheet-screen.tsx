import { router, useLocalSearchParams } from 'expo-router'
import { useEffect, useRef } from 'react'
import { Sheet } from '@/shared/components'
import { DOC_TO_PROFILE_COPY, MY_ROUTES, useConvertDocument } from '@/features/my'
import type { IdParams } from '@/shared/navigation/types'

const DocToProfileSheetScreen = () => {
  const { id } = useLocalSearchParams<IdParams>()
  const mounted = useRef(true)
  useEffect(() => () => {
    mounted.current = false
  }, [])
  const convert = useConvertDocument((documentId, jobId) => {
    if (mounted.current) router.back()
    router.push({ pathname: MY_ROUTES.pushDoc, params: { id: documentId, ...(jobId ? { jobId } : {}) } })
  })
  return (
    <Sheet
      title={DOC_TO_PROFILE_COPY.title}
      description={DOC_TO_PROFILE_COPY.body}
      action={{ label: DOC_TO_PROFILE_COPY.action, onPress: () => convert.mutate(id), pending: convert.isPending }}
    />
  )
}

export default DocToProfileSheetScreen
