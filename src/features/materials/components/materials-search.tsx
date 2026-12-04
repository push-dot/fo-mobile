import { LinearGradient } from 'expo-linear-gradient'
import { useState } from 'react'
import { KeyboardAvoidingView, Platform, Pressable, TextInput, useWindowDimensions, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { GlassField, Icon } from '@/shared/components'
import { useKeyboardHeight } from '@/shared/hooks/use-keyboard-height'
import { inputReset } from '@/shared/components/text-field-metrics'
import { fontFor, useColors } from '@/theme'
import { CLEAR_SEARCH_LABEL, SEARCH_DOCK, SEARCH_FADE, SEARCH_LABEL, SEARCH_PLACEHOLDER, MATERIALS_SEARCH_LAYOUT } from '../constants'
import { useListSize } from '../hooks'
import type { MaterialsSearchProps } from '../types'

const MaterialsSearch = ({ value, onChange }: MaterialsSearchProps) => {
  const c = useColors()
  const { field: size } = useListSize()
  const keyboard = useKeyboardHeight()
  const insets = useSafeAreaInsets()
  const screen = useWindowDimensions().height
  const [sheetHeight, setSheetHeight] = useState(screen)
  return (
    <KeyboardAvoidingView
      behavior="padding"
      keyboardVerticalOffset={Platform.OS === 'ios' ? screen - sheetHeight : 0}
      onLayout={(e) => setSheetHeight(e.nativeEvent.layout.y + e.nativeEvent.layout.height)}
      pointerEvents="box-none"
      style={styles.dock}
    >
      <View style={styles.wrap(Boolean(keyboard), insets.bottom)}>
        <LinearGradient pointerEvents="none" colors={[c.bg, c.bg, `${c.bg}00`]} locations={SEARCH_FADE.stops} start={SEARCH_FADE.start} end={SEARCH_FADE.end} style={styles.fade} />
        <GlassField style={styles.glass(size.borderRadius)}>
          <View style={styles.field(size.height)}>
            <Icon name="search" size={MATERIALS_SEARCH_LAYOUT.searchIconSize} color="t3" />
            <TextInput
              value={value}
              onChangeText={onChange}
              placeholder={SEARCH_PLACEHOLDER}
              placeholderTextColor={c.t3}
              accessibilityRole="search"
              returnKeyType="search"
              autoCorrect={false}
              autoCapitalize="none"
              lineBreakStrategyIOS="hangul-word"
              accessibilityLabel={SEARCH_LABEL}
              style={styles.input}
            />
            {value ? (
              <Pressable accessibilityRole="button" accessibilityLabel={CLEAR_SEARCH_LABEL} onPress={() => onChange('')} style={styles.clear}>
                <View style={styles.clearDot}>
                  <Icon name="x" size={MATERIALS_SEARCH_LAYOUT.xIconSize} color="t3" />
                </View>
              </Pressable>
            ) : null}
          </View>
        </GlassField>
      </View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create((theme) => ({
  field: (height: number) => ({ flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], height, paddingLeft: theme.spacing[4], paddingRight: MATERIALS_SEARCH_LAYOUT.fieldPaddingRight }),
  input: {
    flex: 1,
    fontSize: theme.type.b1.fontSize,
    letterSpacing: theme.type.b1.letterSpacing,
    color: theme.colors.t1,
    ...inputReset,
    ...fontFor('400'),
  },
  clear: { width: SEARCH_DOCK.clear, height: SEARCH_DOCK.clear, alignItems: 'center', justifyContent: 'center', marginRight: MATERIALS_SEARCH_LAYOUT.clearMarginRight },
  clearDot: { width: SEARCH_DOCK.clearDot, height: SEARCH_DOCK.clearDot, borderRadius: theme.radius.pill, backgroundColor: theme.colors.fill2, alignItems: 'center', justifyContent: 'center' },
  dock: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  wrap: (keyboardOpen: boolean, bottom: number) => ({ paddingTop: SEARCH_DOCK.fade, paddingHorizontal: theme.spacing[4], paddingBottom: (keyboardOpen ? 0 : bottom) + SEARCH_DOCK.gapBelow }),
  fade: { position: 'absolute', inset: 0 },
  glass: (borderRadius: number) => ({ borderRadius }),
}))

export default MaterialsSearch
