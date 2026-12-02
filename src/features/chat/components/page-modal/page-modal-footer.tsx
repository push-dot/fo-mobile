import { Platform, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import PageModalFade from './page-modal-fade'
import type { PageModalFooterProps } from '../../types'
import { PAGE_MODAL_FOOTER_LAYOUT } from '../../constants'

const PageModalFooter = ({ frame, fill, fadeAbove, children }: PageModalFooterProps) => {
  const insets = useSafeAreaInsets()
  const ios = Platform.OS === 'ios'
  return (
    <View style={[styles.footer(frame.footerSide, insets.bottom + frame.footerPad), !ios && styles.footerBar]}>
      {ios ? <PageModalFade fill={fill} fadeAbove={fadeAbove} /> : null}
      {children}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  footer: (paddingHorizontal: number | undefined, bottom: number) => ({
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: paddingHorizontal ?? theme.spacing[4],
    paddingTop: PAGE_MODAL_FOOTER_LAYOUT.footerPaddingTop,
    paddingBottom: bottom,
  }),
  footerBar: { backgroundColor: theme.colors.bg, borderTopWidth: 1, borderTopColor: theme.colors.line },
}))

export default PageModalFooter
