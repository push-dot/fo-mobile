import { SkeletonRows, StatusNote } from '@/shared/components'
import { SEARCH_EMPTY, SEARCH_ERROR_LINES, SEARCH_RETRY_LABEL, SEARCH_SKELETON } from '../constants'
import type { SearchResultsEmptyProps } from '../types'

const SearchResultsEmpty = ({ loading, failed, done, onRetry }: SearchResultsEmptyProps) => {
  if (loading) return <SkeletonRows {...SEARCH_SKELETON} />
  if (failed) return <StatusNote lines={SEARCH_ERROR_LINES} action={{ label: SEARCH_RETRY_LABEL, onPress: onRetry }} anchored />
  if (done) return <StatusNote lines={[SEARCH_EMPTY]} anchored />
  return null
}

export default SearchResultsEmpty
