import { Platform, Pressable, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { Composer } from '@/features/chat'
import { composerPadding, Icon, Text } from '@/shared/components'
import { useKeyboardHeight } from '@/shared/hooks/use-keyboard-height'
import { CANCEL_REPLY, COMMENT_LABEL, COMMENT_PLACEHOLDER, MAX_COMMENT, REPLY_PLACEHOLDER, REPLYING_SUFFIX, COMMENT_COMPOSER_LAYOUT } from '../constants'
import { useCommentComposer } from '../hooks'
import type { CommentComposerProps } from '../types'

const CommentComposer = ({ postId, replyTo, onClearReply, inputRef }: CommentComposerProps) => {
  const insets = useSafeAreaInsets()
  const keyboardUp = useKeyboardHeight() > 0
  const composer = useCommentComposer(postId, onClearReply)
  return (
    <View style={styles.composer(insets.bottom, keyboardUp)}>
      {replyTo ? (
        <View style={styles.reply}>
          <Text v="c1" color="t3" style={styles.replyText}>
            {replyTo.name}
            {REPLYING_SUFFIX}
          </Text>
          <Pressable accessibilityRole="button" accessibilityLabel={CANCEL_REPLY} onPress={onClearReply} hitSlop={COMMENT_COMPOSER_LAYOUT.pressableHitSlop}>
            <Icon name="x" size={COMMENT_COMPOSER_LAYOUT.xIconSize} color="t3" />
          </Pressable>
        </View>
      ) : null}
      <Composer
        tools={false}
        label={COMMENT_LABEL}
        maxLength={MAX_COMMENT}
        inputRef={inputRef}
        value={composer.text}
        onChangeText={composer.setText}
        placeholder={replyTo ? REPLY_PLACEHOLDER : COMMENT_PLACEHOLDER}
        sending={composer.sending}
        onSend={() => composer.send(replyTo?.id)}
      />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  composer: (bottom: number, keyboardUp: boolean) => ({
    ...composerPadding(Platform.OS === 'ios', bottom, keyboardUp),
    backgroundColor: Platform.OS === 'ios' ? 'transparent' : theme.colors.bg,
    gap: theme.spacing[2],
  }),
  reply: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: theme.spacing[2] },
  replyText: { flex: 1 },
}))

export default CommentComposer
