import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import type { Post } from '@push/api-client'
import { Text } from '../../../shared/components'
import { authorLine, postAuthor } from '../utils'
import AuthorName from './author-name'
import Avatar from './avatar'

const AuthorRow = ({ post, size, showViews = false }: { post: Post; size: number; showViews?: boolean }) => {
  const author = postAuthor(post.author)
  return (
    <View style={styles.row}>
      <Avatar author={author} size={size} />
      <View style={styles.text}>
        <AuthorName author={author} v="b2" />
        <Text v="c2" color="t3">
          {authorLine(post, showViews)}
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3] },
  text: { flexShrink: 1 },
}))

export default AuthorRow
