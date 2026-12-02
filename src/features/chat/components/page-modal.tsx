import { router } from 'expo-router'
import { Platform, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { ToastHost } from '@/shared/components'
import { sheetHeaderTop } from '@/shared/navigation'
import { iosSheetFill, useColors, useThemeMode } from '@/theme'
import { GLASS_BUTTON_SIZE, PAGE_MODAL_LAYOUT } from '../constants'
import { pageModalFrame } from '../utils/page-modal-frame'
import { headerInset } from '../utils/header-inset'
import PageModalBody from './page-modal/page-modal-body'
import PageModalFooter from './page-modal/page-modal-footer'
import PageModalHeader from './page-modal/page-modal-header'
import type { PageModalProps } from '../types'

const PageModal = ({ onClose = () => router.back(), title, right, left, nav, children, footer, page, closeFilled, fadeAbove = 0, scroll = true, ...variant }: PageModalProps) => {
  const c = useColors()
  const mode = useThemeMode()
  const insets = useSafeAreaInsets()
  const ios = Platform.OS === 'ios'
  const frame = pageModalFrame({ ...variant, ios }, headerInset(ios, !!nav))
  const fill = frame.iosSheet && !variant.white ? iosSheetFill[mode] : c.bg
  return (
    <View style={styles.root(fill, frame.top, !!page, insets.top)}>
      <PageModalHeader frame={frame} title={title} left={left} right={right} closeFilled={closeFilled} onClose={onClose} />
      <PageModalBody scroll={scroll} flush={frame.modalPage || frame.iosSheet} withFooter={!!footer}>
        {children}
      </PageModalBody>
      {footer ? (
        <PageModalFooter frame={frame} fill={fill} fadeAbove={fadeAbove}>
          {footer}
        </PageModalFooter>
      ) : null}
      {ios ? <ToastHost /> : null}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  root: (fill: string, top: number | undefined, page: boolean, insetTop: number) => ({
    flex: 1,
    backgroundColor: fill,
    paddingTop: top ?? (Platform.OS === 'ios' ? (page ? insetTop + PAGE_MODAL_LAYOUT.pageTopGap : theme.spacing[4]) : sheetHeaderTop(Platform.OS, true, insetTop, GLASS_BUTTON_SIZE)),
  }),
}))

export default PageModal
