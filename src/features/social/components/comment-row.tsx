import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Avatar, Text } from '@/shared/components'
import { timeAgo } from '@/shared/utils'
import { AVATAR_SIZE, REPLY_INDENT, REPLY_LABEL, COMMENT_ROW_LAYOUT } from '../constants'
import { authorInitial, postAuthor } from '../utils/post-author'
import AuthorName from './author-name'
import type { CommentRowProps } from '../types'

const CommentRow = ({ comment, reply, onReply }: CommentRowProps) => {
  const author = postAuthor(comment.author)
  return (
    <View style={[styles.row, reply && styles.reply]}>
      <Avatar initial={authorInitial(author)} url={author.avatarUrl} square={author.company} size={AVATAR_SIZE.comment} />
      <View style={styles.body}>
        <AuthorName author={author} v="c1">
          <Text v="c1" color="t3">
            {timeAgo(comment.createdAt, new Date())}
          </Text>
        </AuthorName>
        <Text v="b2">{comment.body}</Text>
        <Pressable accessibilityRole="button" onPress={onReply} hitSlop={COMMENT_ROW_LAYOUT.pressableHitSlop} style={styles.replyButton}>
          <Text v="c2" color="t3" weight="600">
            {REPLY_LABEL}
          </Text>
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', gap: theme.spacing[3], marginLeft: 0, marginBottom: theme.spacing[4] },
  reply: { marginLeft: REPLY_INDENT },
  body: { flex: 1, gap: theme.spacing[1] },
  replyButton: { alignSelf: 'flex-start' },
}))

export default CommentRow
