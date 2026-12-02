import { router } from 'expo-router'
import { LegendList, type LegendListRenderItemProps } from '@legendapp/list/react-native'
import { ActivityIndicator, KeyboardAvoidingView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { COMMENT_ITEM_SIZE, CommentComposer, CommentRow, MORE_LABEL, POST_NOT_FOUND, PostHeader, usePostDetail, type ThreadedComment } from '@/features/social'
import { NativeTopBar, Text } from '@/shared/components'
import type { PostDetailScreenProps } from './types'
import { ACTION_ICON } from './constants'

const PostDetailScreen = ({ id }: PostDetailScreenProps) => {
  const detail = usePostDetail(id)
  const renderComment = ({ item }: LegendListRenderItemProps<ThreadedComment>) => <CommentRow comment={item} reply={item.reply} onReply={() => detail.reply(item)} />

  return (
    <View style={styles.screen}>
      <NativeTopBar onBack={() => router.back()} actions={[{ icon: ACTION_ICON.more, label: MORE_LABEL, menu: detail.menu }]} />
      {detail.post ? (
        <KeyboardAvoidingView style={styles.body} behavior="padding">
          <LegendList
            data={detail.comments.rows}
            recycleItems
            estimatedItemSize={COMMENT_ITEM_SIZE}
            keyExtractor={(r) => r.id}
            ListHeaderComponent={<PostHeader post={detail.post} />}
            renderItem={renderComment}
            contentInsetAdjustmentBehavior="automatic"
            contentContainerStyle={styles.list}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="interactive"
            onEndReached={detail.comments.loadMore}
            ListFooterComponent={detail.comments.loading ? <ActivityIndicator style={styles.footer} /> : undefined}
          />
          <CommentComposer postId={id} replyTo={detail.replyTo} onClearReply={detail.clearReply} inputRef={detail.inputRef} />
        </KeyboardAvoidingView>
      ) : (
        <View style={styles.center}>
          {detail.failed ? (
            <Text v="b2" color="t3">
              {POST_NOT_FOUND}
            </Text>
          ) : (
            <ActivityIndicator />
          )}
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  body: { flex: 1 },
  list: { paddingHorizontal: theme.spacing[5], paddingBottom: theme.spacing[4] },
  footer: { padding: theme.spacing[4] },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
}))

export default PostDetailScreen
