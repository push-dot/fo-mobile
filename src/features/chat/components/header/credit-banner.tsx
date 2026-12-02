import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import type { CreditBannerProps } from '../../types'
import { bannerText } from '../../utils/header-state'
import { CREDIT_ACTION_LABEL, creditBannerMarginBottom, CREDIT_BANNER_LAYOUT } from '../../constants'

const CreditBanner = ({ banner, onAction }: CreditBannerProps) => (
  <View accessibilityRole="alert" style={styles.banner}>
    <Icon name="alert" size={CREDIT_BANNER_LAYOUT.alertIconSize} color="t2" />
    <Text v="c1" style={styles.message}>
      {bannerText(banner)}
    </Text>
    {banner.action ? (
      <Pressable accessibilityRole="button" onPress={() => onAction(banner.action!)} style={styles.action}>
        <Text v="c1" weight="700" color="bg" style={styles.actionLabel}>
          {CREDIT_ACTION_LABEL[banner.action]}
        </Text>
      </Pressable>
    ) : null}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  banner: {
    marginHorizontal: theme.spacing[4],
    marginBottom: creditBannerMarginBottom,
    flexDirection: 'row',
    alignItems: 'center',
    gap: CREDIT_BANNER_LAYOUT.bannerGap,
    paddingVertical: CREDIT_BANNER_LAYOUT.bannerPaddingVertical,
    paddingLeft: CREDIT_BANNER_LAYOUT.bannerPaddingLeft,
    paddingRight: CREDIT_BANNER_LAYOUT.bannerPaddingRight,
    borderRadius: CREDIT_BANNER_LAYOUT.bannerBorderRadius,
    backgroundColor: theme.colors.bg2,
  },
  message: { flex: 1, fontSize: CREDIT_BANNER_LAYOUT.messageFontSize, lineHeight: CREDIT_BANNER_LAYOUT.messageLineHeight },
  action: { height: CREDIT_BANNER_LAYOUT.actionHeight, paddingHorizontal: CREDIT_BANNER_LAYOUT.actionPaddingHorizontal, borderRadius: CREDIT_BANNER_LAYOUT.actionBorderRadius, justifyContent: 'center', backgroundColor: theme.colors.t1 },
  actionLabel: { fontSize: CREDIT_BANNER_LAYOUT.actionLabelFontSize },
}))

export default CreditBanner
