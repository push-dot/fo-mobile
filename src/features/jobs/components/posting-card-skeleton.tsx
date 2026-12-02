import { View } from 'react-native'
import { Skeleton } from '@/shared/components'
import { StyleSheet } from 'react-native-unistyles'
import { radius } from '@/theme'
import { CARD_RADIUS, POSTING_CARD_SKELETON_LAYOUT } from '../constants'
import type { PostingCardSkeletonProps } from '../types'

const PostingCardSkeleton = ({ width }: PostingCardSkeletonProps) => (
  <View style={styles.card(width)}>
    <View style={styles.head}>
      <Skeleton width={POSTING_CARD_SKELETON_LAYOUT.skeletonWidth} height={POSTING_CARD_SKELETON_LAYOUT.skeletonHeight} />
      <Skeleton width={POSTING_CARD_SKELETON_LAYOUT.skeletonWidth2} height={POSTING_CARD_SKELETON_LAYOUT.skeletonHeight2} />
    </View>
    <Skeleton width="100%" height={POSTING_CARD_SKELETON_LAYOUT.skeletonHeight3} />
    <Skeleton width="70%" height={POSTING_CARD_SKELETON_LAYOUT.skeletonHeight3} />
    <Skeleton width="50%" height={POSTING_CARD_SKELETON_LAYOUT.skeletonHeight2} />
    <View style={styles.foot}>
      <Skeleton width={POSTING_CARD_SKELETON_LAYOUT.skeletonWidth3} height={POSTING_CARD_SKELETON_LAYOUT.skeletonHeight3} />
      <Skeleton width={POSTING_CARD_SKELETON_LAYOUT.skeletonWidth4} height={POSTING_CARD_SKELETON_LAYOUT.skeletonHeight4} radius={radius.xs} />
    </View>
  </View>
)

const styles = StyleSheet.create((theme) => ({
  card: (width: number) => ({ width, gap: theme.spacing[3], padding: theme.spacing[4], borderRadius: CARD_RADIUS, backgroundColor: theme.colors.bg2 }),
  head: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  foot: { flexDirection: 'row', justifyContent: 'space-between' },
}))

export default PostingCardSkeleton
