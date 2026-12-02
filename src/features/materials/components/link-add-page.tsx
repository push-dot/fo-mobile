import type { LinkKind } from '@push/api-client'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { LINK_KIND_LABEL } from '@/features/chat'
import { Chip, SHEET_LAYOUT, Sheet, SheetScroll, Text, TextField } from '@/shared/components'
import { useSheetScrollMax } from '@/shared/hooks/use-sheet-scroll-max'
import { KIND_CHIP, KIND_GAP, LINK_ADD, LINK_FIELD_HEIGHT, LINK_URL_LABEL, LINK_URL_PLACEHOLDER, PM8_MDET_HEAD } from '../constants'
import { useLinkDraft } from '../hooks'

const MaterialLinkAddPage = () => {
  const draft = useLinkDraft()
  const bound = useSheetScrollMax()
  return (
    <Sheet
      gap={SHEET_LAYOUT.gap}
      layout={{ topGap: SHEET_LAYOUT.topGap, actionGap: SHEET_LAYOUT.actionGap, bottomExtra: SHEET_LAYOUT.bottomExtra, slimAction: true }}
      onLayout={bound.onSheetLayout}
      action={{ label: LINK_ADD.submit, onPress: draft.submit, disabled: draft.disabled, pending: draft.pending }}
    >
      <View style={styles.head}>
        <Text v="h3" weight="600" accessibilityRole="header" style={styles.title}>
          {LINK_ADD.title}
        </Text>
      </View>
      <SheetScroll style={styles.scroll(bound.maxHeight)} onLayout={bound.onScrollLayout} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive">
        <TextField icon="link" placeholder={LINK_URL_PLACEHOLDER} value={draft.url} onChangeText={draft.setUrl} autoCapitalize="none" autoCorrect={false} keyboardType="url" minHeight={LINK_FIELD_HEIGHT} autoFocus accessibilityLabel={LINK_URL_LABEL} />
        <View style={styles.kinds}>
          {(Object.keys(LINK_KIND_LABEL) as LinkKind[]).map((k) => (
            <Chip key={k} label={LINK_KIND_LABEL[k]} on={draft.kind === k} fit={KIND_CHIP} onPress={() => draft.pick(k)} />
          ))}
        </View>
      </SheetScroll>
    </Sheet>
  )
}

const styles = StyleSheet.create((theme) => ({
  head: { minHeight: PM8_MDET_HEAD.minHeight, justifyContent: 'center' },
  title: { textAlign: 'center' },
  scroll: (maxHeight: number) => ({ maxHeight }),
  content: { gap: theme.spacing[3] },
  kinds: { flexDirection: 'row', flexWrap: 'wrap', gap: KIND_GAP },
}))

export default MaterialLinkAddPage
