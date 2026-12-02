import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text, WordClampText } from '@/shared/components'
import { AVATAR_SIZE, COMMENT_PREFIX, IMAGE_GRID, POST_CARD_LAYOUT } from '../constants'
import { useOpenPost } from '../hooks'
import AuthorRow from './author-row'
import ImageGrid from './image-grid'
import type { PostCardProps } from '../types'

const PostCard = ({ post }: PostCardProps) => {
  const openPost = useOpenPost()
  return (
    <Pressable accessibilityRole="button" onPress={() => openPost(post.id)} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <AuthorRow post={post} size={AVATAR_SIZE.card} />
      <View style={styles.body}>
        <Text v="h3">{post.title}</Text>
        <WordClampText v="b2" color="t2" lines={POST_CARD_LAYOUT.wordClampTextLines} ellipsis="line">
          {post.body}
        </WordClampText>
      </View>
      <ImageGrid urls={post.imageUrls} row={IMAGE_GRID.feedRow} />
      <View style={styles.meta}>
        <Icon name="chat" size={POST_CARD_LAYOUT.chatIconSize} color="t3" />
        <Text v="c1" color="t3" weight="600">
          {COMMENT_PREFIX}
          {post.commentCount}
        </Text>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  card: { gap: theme.spacing[3], paddingVertical: theme.spacing[5], paddingHorizontal: theme.spacing[5], opacity: 1 },
  pressed: { opacity: POST_CARD_LAYOUT.pressedOpacity },
  body: { gap: theme.spacing[1] },
  meta: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[1] },
}))

export default PostCard
