import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { AVATAR_SIZE, COMMENT_PREFIX, IMAGE_GRID, PARAGRAPH_BREAK, POST_HEADER_LAYOUT } from '../constants'
import AuthorRow from './author-row'
import Band from './band'
import ImageGrid from './image-grid'
import type { PostHeaderProps } from '../types'

const PostHeader = ({ post }: PostHeaderProps) => (
  <View style={styles.header}>
    <AuthorRow post={post} size={AVATAR_SIZE.detail} showViews />
    <Text v="h1" style={styles.title}>
      {post.title}
    </Text>
    {post.body.split(PARAGRAPH_BREAK).map((paragraph, i) => (
      <Text key={i} v="b1" color="t2">
        {paragraph}
      </Text>
    ))}
    <ImageGrid urls={post.imageUrls} row={IMAGE_GRID.detailRow} />
    <Band style={styles.band} />
    <Text v="h3">
      {COMMENT_PREFIX}
      {post.commentCount}
    </Text>
  </View>
)

const styles = StyleSheet.create((theme) => ({
  header: { gap: theme.spacing[4], paddingTop: theme.spacing[1], paddingBottom: theme.spacing[4] },
  title: { fontSize: POST_HEADER_LAYOUT.titleFontSize, lineHeight: POST_HEADER_LAYOUT.titleLineHeight },
  band: { marginHorizontal: -theme.spacing[5], marginVertical: POST_HEADER_LAYOUT.bandMarginVertical },
}))

export default PostHeader
