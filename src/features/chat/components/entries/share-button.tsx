import { Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon } from '@/shared/components'
import { ENTRY_COPY, SHARE_BUTTON_LAYOUT } from '../../constants'
import type { ShareButtonProps } from '../../types'

const ShareButton = ({ onPress }: ShareButtonProps) => (
  <Pressable accessibilityRole="button" accessibilityLabel={ENTRY_COPY.share} onPress={onPress} style={styles.share}>
    <Icon name="share" size={SHARE_BUTTON_LAYOUT.shareIconSize} color="t2" />
  </Pressable>
)

const styles = StyleSheet.create({
  share: { width: SHARE_BUTTON_LAYOUT.shareWidth, height: SHARE_BUTTON_LAYOUT.shareHeight, alignItems: 'center', justifyContent: 'center' },
})

export default ShareButton
