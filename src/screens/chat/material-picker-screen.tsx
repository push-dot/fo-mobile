import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { MATERIAL_PICKER_COPY, useMaterialPicker } from '@/features/chat'
import { GroupTitle, MaterialNavRow, MaterialPickRow, SECTION_LABEL } from '@/features/materials'
import { Sheet, SheetScroll, TextField } from '@/shared/components'
import { useSheetScrollMax } from '@/shared/hooks/use-sheet-scroll-max'
import type { MaterialPickerScreenProps } from './types'

const MaterialPickerScreen = ({ bot, onClose }: MaterialPickerScreenProps) => {
  const picker = useMaterialPicker(bot, SECTION_LABEL, onClose)
  const bound = useSheetScrollMax()
  return (
    <Sheet title={MATERIAL_PICKER_COPY.title} onLayout={bound.onSheetLayout} action={picker.action}>
      {picker.pasting ? (
        <View style={styles.field}>
          <TextField
            value={picker.text}
            onChangeText={picker.setText}
            placeholder={MATERIAL_PICKER_COPY.urlPlaceholder}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="url"
            autoFocus
            onSubmitEditing={picker.submit}
            accessibilityLabel={MATERIAL_PICKER_COPY.linkLabel}
          />
        </View>
      ) : (
        <SheetScroll style={styles.scroll(bound.maxHeight)} onLayout={bound.onScrollLayout}>
          {picker.sections.map((sec) =>
            sec.rows.length ? (
              <View key={sec.title}>
                <GroupTitle label={sec.title} count={sec.rows.length} />
                {sec.rows.map((r) => (
                  <MaterialPickRow key={r.id} title={r.title} sub={r.meta} picked={picker.isPicked(r.id)} onToggle={() => picker.toggle(r.id)} />
                ))}
              </View>
            ) : null,
          )}
          <GroupTitle label={MATERIAL_PICKER_COPY.other} />
          <MaterialNavRow label={MATERIAL_PICKER_COPY.pickFile} onPress={picker.pickFile} />
          <MaterialNavRow label={MATERIAL_PICKER_COPY.pasteLink} onPress={picker.paste} />
        </SheetScroll>
      )}
    </Sheet>
  )
}

const styles = StyleSheet.create((theme) => ({
  field: { paddingHorizontal: theme.spacing[1] },
  scroll: (maxHeight: number) => ({ maxHeight, marginHorizontal: -theme.spacing[4] }),
}))

export default MaterialPickerScreen
