import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { spacing } from '@/theme'
import { Button, Sheet, SheetScroll, Text } from '@/shared/components'
import { useSheetScrollMax } from '@/shared/hooks/use-sheet-scroll-max'
import { QUICK_START_ACTION_GAP } from '../../constants'
import type { QuickStartFrameProps } from '../../types'
import PageModal from '../page-modal'

const QuickStartFrame = ({ qs, all, action, onClose, children }: QuickStartFrameProps) => {
  const bound = useSheetScrollMax()
  if (all)
    return (
      <PageModal title={qs.title} sheet white onClose={onClose} footer={action ? <Button label={action.label} disabled={action.disabled} onPress={action.onPress} /> : undefined}>
        <View style={styles.page}>{children}</View>
      </PageModal>
    )
  return (
    <Sheet gap={spacing[3]} layout={{ actionGap: QUICK_START_ACTION_GAP }} action={action} onLayout={bound.onSheetLayout}>
      <View style={styles.head}>
        <View style={styles.headText}>
          <Text v="h2" accessibilityRole="header">
            {qs.title}
          </Text>
          {qs.description ? (
            <Text v="b2" color="t3">
              {qs.description}
            </Text>
          ) : null}
        </View>
      </View>
      <SheetScroll style={styles.scroll(bound.maxHeight)} onLayout={bound.onScrollLayout} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        {children}
      </SheetScroll>
    </Sheet>
  )
}

const styles = StyleSheet.create((theme) => ({
  page: { gap: theme.spacing[4], paddingHorizontal: theme.spacing[5] },
  head: { flexDirection: 'row', alignItems: 'flex-start', gap: theme.spacing[2] },
  headText: { flex: 1, gap: theme.spacing[1] },
  scroll: (maxHeight: number | undefined) => ({ maxHeight }),
  scrollContent: { gap: theme.spacing[3] },
}))

export default QuickStartFrame
