import { ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { PAGE_MODAL_FOOTER_ROOM } from '../../constants'
import type { PageModalBodyProps } from '../../types'

const PageModalBody = ({ scroll, flush, withFooter, children }: PageModalBodyProps) => {
  const insets = useSafeAreaInsets()
  return scroll ? (
    <ScrollView keyboardDismissMode="on-drag" style={[styles.below, flush && styles.flush]} contentContainerStyle={[styles.content(insets.bottom), withFooter && styles.contentFooter(insets.bottom)]}>
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.body, flush && styles.flush]}>{children}</View>
  )
}

const styles = StyleSheet.create((theme) => ({
  below: { marginTop: theme.spacing[1] },
  body: { flex: 1, marginTop: theme.spacing[1] },
  flush: { marginTop: 0 },
  content: (bottom: number) => ({ flexGrow: 1, gap: theme.spacing[1], paddingBottom: bottom + theme.spacing[6] }),
  contentFooter: (bottom: number) => ({ paddingBottom: bottom + theme.spacing[6] + PAGE_MODAL_FOOTER_ROOM }),
}))

export default PageModalBody
