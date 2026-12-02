import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Avatar } from '@/shared/components'
import { AVATAR_SIZE, COMPOSE_AUTHOR_LAYOUT } from '../constants'
import type { ComposeAuthorProps } from '../types'
import { authorInitial } from '../utils/post-author'
import AuthorName from './author-name'

const ComposeAuthor = ({ author }: ComposeAuthorProps) => (
  <View style={styles.author}>
    <Avatar initial={authorInitial(author)} url={author.avatarUrl} square={author.company} size={AVATAR_SIZE.compose} />
    <AuthorName author={author} v="b2" />
  </View>
)

const styles = StyleSheet.create((theme) => ({
  author: { flexDirection: 'row', alignItems: 'center', gap: COMPOSE_AUTHOR_LAYOUT.authorGap, paddingHorizontal: theme.spacing[1] },
}))

export default ComposeAuthor
