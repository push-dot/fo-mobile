import { router, useLocalSearchParams } from 'expo-router'
import { useEffect, useState } from 'react'
import { Platform, View } from 'react-native'
import { SETTINGS_PICK_COPY, TextAction, useSettingsPick, type SettingsPickKind } from '@/features/my'
import { Sheet, Text, WheelPicker } from '@/shared/components'
import { StyleSheet } from 'react-native-unistyles'
import { SETTINGS_PICK_SHEET_SCREEN_LAYOUT } from './constants'
import type { KindParams } from '@/shared/navigation/types'

const SettingsPickSheetScreen = () => {
  const { kind } = useLocalSearchParams<KindParams<SettingsPickKind>>()
  const android = Platform.OS === 'android'
  const { pick, ready, current, apply } = useSettingsPick(kind)
  const [draft, setDraft] = useState<string | undefined>(current)
  useEffect(() => {
    if (!pick) router.back()
  }, [pick])
  if (!pick || !ready || !current) return null

  const items = pick.items.map(({ key, label }) => ({ key, label }))

  const confirm = () => {
    if (draft) apply(draft)
    router.back()
  }
  return (
    <Sheet gap={android ? undefined : 0} action={android ? { label: SETTINGS_PICK_COPY.apply, onPress: confirm } : undefined}>
      {android ? (
        <Text v="h2" weight="400" accessibilityRole="header" style={styles.androidTitle}>
          {pick.title}
        </Text>
      ) : null}
      {android ? null : (
        <View style={styles.iosHeader}>
          <View style={styles.iosHeaderSpacer} />
          <Text v="h3" weight="600" accessibilityRole="header">
            {pick.title}
          </Text>
          <TextAction label={SETTINGS_PICK_COPY.apply} bold onPress={confirm} />
        </View>
      )}
      <View style={android ? undefined : styles.iosPicker}>
        <WheelPicker items={items} value={draft ?? current} onChange={setDraft} accessibilityLabel={pick.title} short />
      </View>
    </Sheet>
  )
}

const styles = StyleSheet.create((theme) => ({
  androidTitle: { fontSize: SETTINGS_PICK_SHEET_SCREEN_LAYOUT.androidTitleFontSize, lineHeight: theme.type.h2.lineHeight },
  iosHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: SETTINGS_PICK_SHEET_SCREEN_LAYOUT.iosHeaderHeight },
  iosHeaderSpacer: { minWidth: SETTINGS_PICK_SHEET_SCREEN_LAYOUT.iosHeaderSpacerMinWidth },
  iosPicker: { marginTop: SETTINGS_PICK_SHEET_SCREEN_LAYOUT.iosPickerMarginTop, marginBottom: theme.spacing[5] },
}))

export default SettingsPickSheetScreen
