import { Platform } from 'react-native'
import { HubFilterSheet, useHubFilterDraft } from '@/features/hub'
import { IOS_SHEET_ACTION_GAP, Sheet, SHEET_ACTION_GAP } from '@/shared/components'
import { useSheetScrollMax } from '@/shared/hooks/use-sheet-scroll-max'

const HubFilterSheetScreen = () => {
  const filter = useHubFilterDraft()
  const bound = useSheetScrollMax()
  const ios = Platform.OS === 'ios'
  return (
    <Sheet
      gap={ios ? 0 : undefined}
      layout={{ slimAction: ios, actionGap: ios ? IOS_SHEET_ACTION_GAP : SHEET_ACTION_GAP }}
      onLayout={bound.onSheetLayout}
      action={{ label: filter.label, onPress: filter.apply }}
    >
      <HubFilterSheet draft={filter.draft} sent={filter.sent} onChange={filter.setDraft} scroll={{ maxHeight: bound.maxHeight, onLayout: bound.onScrollLayout }} />
    </Sheet>
  )
}

export default HubFilterSheetScreen
