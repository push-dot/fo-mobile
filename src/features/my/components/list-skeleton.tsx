import { SkeletonRows } from '@/shared/components'
import { radius } from '@/theme'
import { LIST_SKELETON_LINES, LIST_SKELETON_LAYOUT } from '../constants'
import type { ListSkeletonProps } from '../types'

const ListSkeleton = ({ count = LIST_SKELETON_LAYOUT.defaultCount }: ListSkeletonProps) => (
  <SkeletonRows count={count} lead={{ size: LIST_SKELETON_LAYOUT.skeletonRowsLeadSize, radius: radius.md }} lines={LIST_SKELETON_LINES} />
)

export default ListSkeleton
