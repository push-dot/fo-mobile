import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Avatar, Text } from '@/shared/components'
import { authorInitial, postAuthor } from '../utils/post-author'
import { authorLine } from '../utils/post-info'
import AuthorName from './author-name'
import type { AuthorRowProps } from '../types'

const AuthorRow = ({ post, size, showViews = false }: AuthorRowProps) => {
  const author = postAuthor(post.author)
  return (
    <View style={styles.row}>
      <Avatar initial={authorInitial(author)} url={author.avatarUrl} square={author.company} size={size} />
      <View style={styles.text}>
        <AuthorName author={author} v="b2" />
        <Text v="c2" color="t3">
          {authorLine(post, showViews, new Date())}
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
