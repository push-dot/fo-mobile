import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { hitSlopTo } from '@/theme'
import { NOTICE_ACTION_LABEL, NOTICE_BANNER_LAYOUT, NOTICE_CLOSE_LABEL } from '../constants'
import type { NoticeBannerProps } from '../types'

const NoticeBanner = ({ notice, onOpen, onClose }: NoticeBannerProps) => (
  <View accessibilityRole="alert" style={styles.banner}>
    <Icon name="alert" size={NOTICE_BANNER_LAYOUT.iconSize} color="t2" />
    <Text v="c1" style={styles.message}>
      {notice.title}
    </Text>
    <Pressable accessibilityRole="button" onPress={onOpen} style={styles.action}>
      <Text v="c1" weight="700" color="bg" style={styles.actionLabel}>
        {NOTICE_ACTION_LABEL}
      </Text>
    </Pressable>
    <Pressable accessibilityRole="button" accessibilityLabel={NOTICE_CLOSE_LABEL} hitSlop={hitSlopTo(NOTICE_BANNER_LAYOUT.closeSize, NOTICE_BANNER_LAYOUT.closeSize)} onPress={onClose} style={styles.close}>
      <Icon name="x" size={NOTICE_BANNER_LAYOUT.closeIconSize} color="t2" />
    </Pressable>
  </View>
)

const styles = StyleSheet.create((theme) => ({
  banner: {
    marginHorizontal: theme.spacing[4],
    flexDirection: 'row',
    alignItems: 'center',
    gap: NOTICE_BANNER_LAYOUT.bannerGap,
    paddingVertical: NOTICE_BANNER_LAYOUT.bannerPaddingVertical,
    paddingLeft: NOTICE_BANNER_LAYOUT.bannerPaddingLeft,
    paddingRight: NOTICE_BANNER_LAYOUT.bannerPaddingRight,
    borderRadius: NOTICE_BANNER_LAYOUT.bannerBorderRadius,
    backgroundColor: theme.colors.bg2,
  },
  message: { flex: 1, fontSize: NOTICE_BANNER_LAYOUT.messageFontSize, lineHeight: NOTICE_BANNER_LAYOUT.messageLineHeight },
  action: { height: NOTICE_BANNER_LAYOUT.actionHeight, paddingHorizontal: NOTICE_BANNER_LAYOUT.actionPaddingHorizontal, borderRadius: NOTICE_BANNER_LAYOUT.actionBorderRadius, justifyContent: 'center', backgroundColor: theme.colors.t1 },
  actionLabel: { fontSize: NOTICE_BANNER_LAYOUT.actionLabelFontSize },
  close: { width: NOTICE_BANNER_LAYOUT.closeSize, height: NOTICE_BANNER_LAYOUT.closeSize, alignItems: 'center', justifyContent: 'center' },
}))

export default NoticeBanner
