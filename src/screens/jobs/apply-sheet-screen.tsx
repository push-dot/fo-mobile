import { useLocalSearchParams } from 'expo-router'
import { StyleSheet } from 'react-native-unistyles'
import { APPLY_PENDING, APPLY_SUBMIT, APPLY_TITLE, ApplySheet, TITLE_JOINER, useApplyFlow } from '@/features/jobs'
import { Sheet, SheetScroll } from '@/shared/components'
import { useSheetScrollMax } from '@/shared/hooks/use-sheet-scroll-max'
import { firstParam } from '@/shared/utils'
import type { PostingIdParams } from '@/shared/navigation/types'

const ApplySheetScreen = () => {
  const postingId = firstParam(useLocalSearchParams<PostingIdParams>().postingId)
  const flow = useApplyFlow(postingId)
  const bound = useSheetScrollMax()

  if (flow.hidden) return null

  const p = flow.posting
  return (
    <Sheet
      onLayout={bound.onSheetLayout}
      title={APPLY_TITLE}
      description={p ? `${p.company}${TITLE_JOINER}${p.title}` : undefined}
      action={{ label: flow.pending ? APPLY_PENDING : APPLY_SUBMIT, onPress: flow.submit, disabled: flow.disabled, pending: flow.pending }}
    >
      <SheetScroll keyboardShouldPersistTaps="handled" style={styles.scroll(bound.maxHeight)} onLayout={bound.onScrollLayout}>
        <ApplySheet main={flow.main} extras={flow.extras} pickedId={flow.pickedId} extraIds={flow.extraIds} onPick={flow.pick} onToggleExtra={flow.toggleExtra} />
      </SheetScroll>
    </Sheet>
  )
}

const styles = StyleSheet.create({
  scroll: (maxHeight: number) => ({ maxHeight }),
})

export default ApplySheetScreen
