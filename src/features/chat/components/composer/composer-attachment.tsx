import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { displayName } from '@/shared/utils'
import { detachLabel } from '../../utils/composer'
import { COMPOSER_ATTACHMENT_LAYOUT, COMPOSER_ATTACHMENT_SHADOW } from '../../constants'
import type { ComposerAttachmentProps } from '../../types'

const ComposerAttachment = ({ name, onClear }: ComposerAttachmentProps) => (
  <Pressable accessibilityRole="button" accessibilityLabel={detachLabel(displayName(name))} onPress={onClear ?? (() => undefined)} style={styles.attachment}>
    <Text v="c1" weight="600" numberOfLines={1} style={styles.attachmentName}>
      {displayName(name)}
    </Text>
    <View style={styles.attachmentClear}>
      <Icon name="x" size={COMPOSER_ATTACHMENT_LAYOUT.xIconSize} color="t3" />
    </View>
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  attachment: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
    height: COMPOSER_ATTACHMENT_LAYOUT.attachmentHeight,
    paddingLeft: COMPOSER_ATTACHMENT_LAYOUT.attachmentPaddingLeft,
    paddingRight: COMPOSER_ATTACHMENT_LAYOUT.attachmentPaddingRight,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.bg,
    boxShadow: COMPOSER_ATTACHMENT_SHADOW(theme.colors.line),
    maxWidth: '70%',
  },
  attachmentName: { flexShrink: 1 },
  attachmentClear: { width: COMPOSER_ATTACHMENT_LAYOUT.attachmentClearWidth, height: COMPOSER_ATTACHMENT_LAYOUT.attachmentClearHeight, borderRadius: COMPOSER_ATTACHMENT_LAYOUT.attachmentClearBorderRadius, alignItems: 'center', justifyContent: 'center' },
}))

export default ComposerAttachment
