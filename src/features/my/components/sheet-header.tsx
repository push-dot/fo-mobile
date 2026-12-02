import { router } from 'expo-router'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, GlassButton, Text } from '@/shared/components'
import { HEADER_COPY, ACTION_ICON } from '../constants'
import { useSheetPushed } from './sheet-pushed'
import type { SheetHeaderProps } from '../types'

const SheetHeader = ({
  title,
  onSave,
  saving,
  canSave = true,
}: SheetHeaderProps) => {
  const disabled = saving || !canSave
  const pushed = useSheetPushed()
  return (
    <View style={styles.row}>
      <GlassButton actions={[pushed ? { icon: ACTION_ICON.back, label: HEADER_COPY.back, onPress: () => router.back() } : { icon: ACTION_ICON.close, label: HEADER_COPY.close, onPress: () => router.back() }]} />
      <Text v="h3" accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <Button label={saving ? HEADER_COPY.saving : HEADER_COPY.save} size="pill" disabled={disabled} onPress={onSave} />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
    paddingHorizontal: theme.spacing[5],
    paddingVertical: theme.spacing[4],
  },
  title: { flex: 1, textAlign: 'center' },
}))

export default SheetHeader
