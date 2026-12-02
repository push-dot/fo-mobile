import { router } from 'expo-router'
import { useState } from 'react'
import { Platform, Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Sheet, Text, TextField } from '@/shared/components'
import { hitSlopTo, spacing } from '@/theme'
import { DOC_RENAME_COPY, DOC_TITLE_MAX, RENAME_BOTTOM_EXTRA, RENAME_CLEAR_ICON, RENAME_CLEAR_SIZE, RENAME_TITLE_LIFT, RENAME_SHEET_LAYOUT } from '../constants'
import { renamedTitle, savedLength, titleOver, typedTitle } from '../utils'
import type { RenameSheetProps } from '../types'

const RenameSheet = ({
  title,
  current,
  pending,
  onRename,
}: RenameSheetProps) => {
  const [typed, setTyped] = useState<string>()
  const value = typed ?? current ?? ''
  const over = titleOver(value)
  const save = () => {
    if (current === undefined || pending || over) return
    const next = renamedTitle(current, value)
    if (!next) return router.back()
    onRename(next)
  }
  return (
    <Sheet gap={spacing[1]} layout={{ actionGap: RENAME_SHEET_LAYOUT.sheetLayoutActionGap, slimAction: true, bottomExtra: RENAME_BOTTOM_EXTRA }} action={{ label: DOC_RENAME_COPY.save, onPress: save, disabled: current === undefined || !value.trim() || over || pending }}>
      <View style={styles.titleRow}>
        <Text v="h3" weight="600" accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
      </View>
      <View style={styles.body}>
        <Text v="b2" color="t2">
          {DOC_RENAME_COPY.description}
        </Text>
        <View style={styles.field}>
          <TextField
            value={value}
            onChangeText={(t) => setTyped(typedTitle(value, t))}
            placeholder={DOC_RENAME_COPY.placeholder}
            returnKeyType="done"
            onSubmitEditing={save}
            accessibilityLabel={DOC_RENAME_COPY.field}
            trailing={
              value ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={DOC_RENAME_COPY.clear}
                  hitSlop={hitSlopTo(RENAME_CLEAR_SIZE, RENAME_CLEAR_SIZE)}
                  onPress={() => setTyped('')}
                  style={styles.clear}
                >
                  <Icon name="x" size={RENAME_CLEAR_ICON} color="t3" />
                </Pressable>
              ) : null
            }
          />
        </View>
        <Text v="c1" color={over ? 'red' : 't3'} style={styles.count}>
          {savedLength(value)}/{DOC_TITLE_MAX}
        </Text>
      </View>
    </Sheet>
  )
}

const styles = StyleSheet.create((theme) => ({
  titleRow: { minHeight: RENAME_SHEET_LAYOUT.titleRowMinHeight, justifyContent: 'center', marginTop: Platform.OS === 'ios' ? RENAME_TITLE_LIFT : 0 },
  title: { textAlign: 'center' },
  body: { paddingHorizontal: theme.spacing[1], gap: RENAME_SHEET_LAYOUT.bodyGap },
  field: { marginTop: theme.spacing[1] },
  clear: { width: RENAME_CLEAR_SIZE, height: RENAME_CLEAR_SIZE, borderRadius: RENAME_CLEAR_SIZE / 2, backgroundColor: theme.colors.fill, alignItems: 'center', justifyContent: 'center' },
  count: { alignSelf: 'flex-end', paddingTop: RENAME_SHEET_LAYOUT.countPaddingTop, paddingRight: theme.spacing[1] },
}))

export default RenameSheet
