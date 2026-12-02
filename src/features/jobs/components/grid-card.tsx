import { router } from 'expo-router'
import { postingPath } from '@/shared/navigation/routes'
import { usePrefetchPosting } from '../api/hooks'
import JobCard from './job-card'
import type { GridCardProps } from '../types'

const GridCard = ({
  posting,
  width,
  onBookmark,
}: GridCardProps) => {
  const prefetchPosting = usePrefetchPosting()
  return (
    <JobCard
      posting={posting}
      width={width}
      onPress={() => router.push(postingPath(posting.id))}
      onPressIn={() => prefetchPosting(posting.id)}
      onBookmark={() => onBookmark(posting)}
    />
  )
}

export default GridCard
