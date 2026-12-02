import { router } from 'expo-router'
import { useEffect, useState } from 'react'
import { Platform, View } from 'react-native'
import { Sheet, SheetScroll, Text, TextField } from '@/shared/components'
import { useSheetScrollMax } from '@/shared/hooks/use-sheet-scroll-max'
import { SHEET_LAYOUT as PM8 } from '@/shared/components/constants'
import { sheetSecondaryFill } from '@/shared/components/sheet-fill'
import { useChoiceModal } from '@/shared/navigation'
import { StyleSheet } from 'react-native-unistyles'
import { useThemeMode } from '@/theme'
import ChoiceButtons from './choice-buttons'
import { choiceConfirm, toggleChoice } from './choice-confirm'
import ChoiceForm from './choice-form'
import ChoiceItems from './choice-items'
import ChoicePair from './choice-pair'
import { HEAD_MIN_HEIGHT, MESSAGE_GAP } from './constants'
import { useChoiceHandoff } from './use-choice-handoff'

const ChoiceSheetScreen = () => {
  const dark = useThemeMode() === 'dark'
  const request = useChoiceModal((s) => s.request)
  const bound = useSheetScrollMax()
  const form = request?.form
  const [selected, setSelected] = useState(form?.selected ?? [])
  const [on, setOn] = useState(form?.toggle?.on ?? false)
  const [text, setText] = useState('')
  useEffect(() => {
    if (!request) router.back()
  }, [request])
  const run = useChoiceHandoff(request?.onDismiss)
  if (!request) return null
  const input = request.input
  const confirm = choiceConfirm(request, selected, on, text)
  const closeLabel = request.confirm?.closeLabel
  const toggleOption = (i: number) => setSelected((cur) => toggleChoice(cur, i, form?.multi))
  const secondaryFill = sheetSecondaryFill(Platform.OS === 'ios', dark)
  const secondaryStyle = secondaryFill ? styles.fill(secondaryFill) : null
  return (
    <Sheet onLayout={bound.onSheetLayout} gap={PM8.gap} layout={{ topGap: PM8.topGap, actionGap: PM8.actionGap, bottomExtra: PM8.bottomExtra, slimAction: true }} action={confirm && !closeLabel ? { label: confirm.label, onPress: () => run(confirm.onPress), disabled: confirm.disabled } : undefined}
      secondary={request.confirm?.secondary ? { label: request.confirm.secondary.label, onPress: () => run(request.confirm!.secondary!.onPress), fill: secondaryFill } : undefined}
    >
      <View style={styles.head}>
        <Text v="h3" weight="600" accessibilityRole="header" style={styles.title}>
          {request.title}
        </Text>
      </View>
      <SheetScroll style={styles.scroll(bound.maxHeight)} onLayout={bound.onScrollLayout} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      {request.message ? (
        <Text v={request.items ? 'b2' : 'b1'} color="t2" style={[styles.message, (request.items || form) && styles.messageGap]}>
          {request.message}
        </Text>
      ) : null}
      {request.items && request.buttons ? <ChoiceButtons items={request.items} run={run} secondaryStyle={secondaryStyle} /> : null}
      {request.items && !request.buttons ? <ChoiceItems items={request.items} run={run} /> : null}
      {input ? (
        <TextField value={text} onChangeText={setText} placeholder={input.placeholder} autoCapitalize="none" autoCorrect={false} keyboardType={input.keyboardType} autoFocus accessibilityLabel={input.placeholder} />
      ) : null}
      {form ? <ChoiceForm form={form} selected={selected} onToggleOption={toggleOption} on={on} onToggle={setOn} /> : null}
      </SheetScroll>
      {confirm && closeLabel ? (
        <ChoicePair closeLabel={closeLabel} onClose={() => router.back()} label={confirm.label} onPress={() => run(confirm.onPress)} secondaryStyle={secondaryStyle} />
      ) : null}
    </Sheet>
  )
}

const styles = StyleSheet.create((theme) => ({
  fill: (backgroundColor: string) => ({ backgroundColor }),
  head: { minHeight: HEAD_MIN_HEIGHT, justifyContent: 'center' },
  title: { textAlign: 'center' },
  scroll: (maxHeight: number) => ({ maxHeight }),
  content: { gap: PM8.gap },
  message: { paddingHorizontal: theme.spacing[1], marginBottom: 0 },
  messageGap: { marginBottom: MESSAGE_GAP },
}))

export default ChoiceSheetScreen
