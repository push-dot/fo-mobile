import { useLocalSearchParams } from 'expo-router'
import { Platform } from 'react-native'
import { CHIP_FILTER_KINDS, CHIP_SHEET_ACTION_GAP, FilterSheetBody, LONG_FILTER_KINDS, filterKindOf, useJobFilterDraft } from '@/features/jobs'
import { useTrendingSkills } from '@/features/search'
import { IOS_SHEET_ACTION_GAP, Sheet, SHEET_ACTION_GAP } from '@/shared/components'
import { useSheetScrollMax } from '@/shared/hooks/use-sheet-scroll-max'
import { firstParam } from '@/shared/utils'
import type { KindParams } from '@/shared/navigation/types'

const JobFilterSheetScreen = () => {
  const kind = filterKindOf(firstParam(useLocalSearchParams<Partial<KindParams>>().kind))
  const filter = useJobFilterDraft(kind)
  const trending = useTrendingSkills()
  const bound = useSheetScrollMax()

  if (!kind) return null
  const compact = CHIP_FILTER_KINDS.includes(kind)
  const isheet = Platform.OS === 'ios' && kind !== 'location'

  return (
    <Sheet
      gap={compact || isheet ? 0 : undefined}
      layout={{ slimAction: isheet, actionGap: isheet ? IOS_SHEET_ACTION_GAP : compact ? CHIP_SHEET_ACTION_GAP : SHEET_ACTION_GAP }}
      onLayout={bound.onSheetLayout}
      action={{ label: filter.label, onPress: filter.apply }}
    >
      <FilterSheetBody
        kind={kind}
        draft={filter.draft}
        trending={trending}
        onChange={filter.setDraft}
        compact={compact}
        scroll={LONG_FILTER_KINDS.includes(kind) ? { maxHeight: bound.maxHeight, onLayout: bound.onScrollLayout } : undefined}
      />
    </Sheet>
  )
}

export default JobFilterSheetScreen
