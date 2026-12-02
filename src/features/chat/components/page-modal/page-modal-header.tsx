import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { GlassButton, Text } from '@/shared/components'
import { CLOSE_LABEL, PAGE_MODAL_HEADER_LAYOUT, CHAT_ACTION_ICONS } from '../../constants'
import type { PageModalHeaderProps } from '../../types'

const PageModalHeader = ({ frame, title, left, right, closeFilled, onClose }: PageModalHeaderProps) => (
  <View style={styles.header(frame.headerHeight, frame.headerSide, frame.headerBelow)}>
    {left ?? <GlassButton filled={frame.iosSheet && !!closeFilled} actions={[{ icon: CHAT_ACTION_ICONS.close, label: CLOSE_LABEL, onPress: onClose }]} />}
    <Text v="h3" accessibilityRole="header" style={styles.title}>
      {title}
    </Text>
    <View style={[styles.right, frame.modalPage && !right && styles.rightSpacer]}>{right}</View>
  </View>
)

const styles = StyleSheet.create((theme) => ({
  header: (minHeight: number | undefined, paddingHorizontal: number, paddingBottom: number | undefined) => ({
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
    minHeight,
    paddingHorizontal,
    paddingBottom: paddingBottom ?? theme.spacing[2],
  }),
  title: { flex: 1, textAlign: 'center' },
  right: { minWidth: PAGE_MODAL_HEADER_LAYOUT.rightMinWidth, alignItems: 'flex-end' },
  rightSpacer: { minWidth: PAGE_MODAL_HEADER_LAYOUT.rightSpacerMinWidth, height: PAGE_MODAL_HEADER_LAYOUT.rightSpacerHeight },
}))

export default PageModalHeader
