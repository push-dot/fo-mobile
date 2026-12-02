import { router } from 'expo-router'
import { JobCard, usePrefetchPosting } from '@/features/jobs'
import { postingPath } from '@/shared/navigation/routes'
import type { SectionCardProps } from '../types'

const SectionCard = ({
  posting,
  onBookmark,
}: SectionCardProps) => {
  const prefetchPosting = usePrefetchPosting()
  return (
    <JobCard
      posting={posting}
      onPress={() => router.push(postingPath(posting.id))}
      onPressIn={() => prefetchPosting(posting.id)}
      onBookmark={() => onBookmark(posting)}
    />
  )
}

export default SectionCard
