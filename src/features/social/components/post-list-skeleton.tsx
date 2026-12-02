import { Fragment } from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { LOADING_LABEL, Skeleton } from '@/shared/components'
import { FEED_SKELETON_CARDS, POST_LIST_SKELETON_LAYOUT } from '../constants'
import Band from './band'

const PostListSkeleton = () => (
  <View accessible accessibilityRole="progressbar" accessibilityLabel={LOADING_LABEL}>
    {Array.from({ length: FEED_SKELETON_CARDS }, (_, index) => (
      <Fragment key={index}>
        <View style={styles.card}>
          <View style={styles.author}>
            <Skeleton width={POST_LIST_SKELETON_LAYOUT.skeletonWidth} height={POST_LIST_SKELETON_LAYOUT.skeletonHeight} radius={POST_LIST_SKELETON_LAYOUT.skeletonRadius} />
            <View style={styles.authorLines}>
              <Skeleton width={POST_LIST_SKELETON_LAYOUT.skeletonWidth2} height={POST_LIST_SKELETON_LAYOUT.skeletonHeight2} />
              <Skeleton width={POST_LIST_SKELETON_LAYOUT.skeletonWidth3} height={POST_LIST_SKELETON_LAYOUT.skeletonHeight3} />
            </View>
          </View>
          <Skeleton width="80%" height={POST_LIST_SKELETON_LAYOUT.skeletonHeight4} />
          <Skeleton width="100%" height={POST_LIST_SKELETON_LAYOUT.skeletonHeight5} />
          <Skeleton width="90%" height={POST_LIST_SKELETON_LAYOUT.skeletonHeight5} />
          <Skeleton width={POST_LIST_SKELETON_LAYOUT.skeletonWidth4} height={POST_LIST_SKELETON_LAYOUT.skeletonHeight2} />
        </View>
        <Band />
      </Fragment>
    ))}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  card: { gap: theme.spacing[3], padding: theme.spacing[5] },
  author: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3] },
  authorLines: { gap: POST_LIST_SKELETON_LAYOUT.authorLinesGap },
}))

export default PostListSkeleton
