import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { StatusNote } from '@/shared/components'
import { JOBS_EMPTY_LINES, POSTINGS_LOAD_FAILED, RESET_FILTERS_LABEL } from '../constants'
import PostingGridSkeleton from './posting-grid-skeleton'
import type { PostingGridEmptyProps } from '../types'

const PostingGridEmpty = ({ pending, failed, cardWidth, onReset }: PostingGridEmptyProps) => (
  <View style={styles.empty}>
    {pending ? (
      <PostingGridSkeleton cardWidth={cardWidth} />
    ) : failed ? (
      <StatusNote lines={POSTINGS_LOAD_FAILED} anchored />
    ) : (
      <StatusNote lines={JOBS_EMPTY_LINES} action={onReset ? { label: RESET_FILTERS_LABEL, onPress: onReset } : undefined} anchored />
    )}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  empty: { marginHorizontal: -theme.spacing[5], flex: 1 },
}))

export default PostingGridEmpty
