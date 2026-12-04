import { router } from 'expo-router'
import { Platform, Pressable, TextInput, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { CLOSE_LABEL, Glass, GlassField, Icon, Text } from '@/shared/components'
import { inputReset } from '@/shared/components/text-field-metrics'
import { fontFor, useColors, useThemeMode } from '@/theme'
import { CLEAR_QUERY_LABEL, SEARCH_BAR, SEARCH_INPUT_LABEL, SEARCH_PLACEHOLDER, SEARCH_BAR_LAYOUT } from '../constants'
import type { SearchBarProps } from '../types'

const SearchBar = ({ value, onChange, onSubmit }: SearchBarProps) => {
  const c = useColors()
  const ios = Platform.OS === 'ios'
  const dark = useThemeMode() === 'dark'
  const insets = useSafeAreaInsets()
  const closeLabel = (
    <Text v="b1" weight="700">
      {CLOSE_LABEL}
    </Text>
  )
  return (
    <View style={styles.bar(insets.top)}>
      <View style={styles.inner}>
        <View style={styles.row}>
          <View style={styles.fieldWrap}>
            <GlassField style={styles.glassField}>
              <View style={styles.field}>
                <Icon name="search" size={SEARCH_BAR_LAYOUT.searchIconSize} color="t3" />
                <TextInput
                  autoFocus
                  value={value}
                  onChangeText={onChange}
                  onSubmitEditing={onSubmit}
                  placeholder={SEARCH_PLACEHOLDER}
                  placeholderTextColor={c.t3}
                  accessibilityRole="search"
                  returnKeyType="search"
                  autoCorrect={false}
                  autoCapitalize="none"
                  accessibilityLabel={SEARCH_INPUT_LABEL}
                  style={styles.input}
                />
                {value ? (
                  <Pressable accessibilityRole="button" accessibilityLabel={CLEAR_QUERY_LABEL} onPress={() => onChange('')} hitSlop={SEARCH_BAR_LAYOUT.pressableHitSlop}>
                    <View style={styles.clear}>
                      <Icon name="x" size={SEARCH_BAR_LAYOUT.xIconSize} color={c.bg} />
                    </View>
                  </Pressable>
                ) : null}
              </View>
            </GlassField>
          </View>
          <Pressable accessibilityRole="button" onPress={() => router.back()}>
            {ios ? (
              <Glass interactive tint={dark ? c.glass : undefined} style={styles.close}>
                {closeLabel}
              </Glass>
            ) : (
              <View style={[styles.close, styles.closeFill]}>{closeLabel}</View>
            )}
          </Pressable>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  field: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], minHeight: SEARCH_BAR.height, paddingHorizontal: theme.spacing[4] },
  input: {
    flex: 1,
    fontSize: theme.type.b1.fontSize,
    letterSpacing: theme.type.b1.letterSpacing,
    color: theme.colors.t1,
    ...inputReset,
    ...fontFor('400'),
  },
  clear: { width: SEARCH_BAR.clearDot, height: SEARCH_BAR.clearDot, borderRadius: theme.radius.pill, backgroundColor: theme.colors.t4, alignItems: 'center', justifyContent: 'center' },
  bar: (top: number) => ({ paddingTop: top, backgroundColor: theme.colors.bg, zIndex: SEARCH_BAR_LAYOUT.barZIndex }),
  inner: { minHeight: SEARCH_BAR.barHeight, justifyContent: 'center', paddingHorizontal: Platform.OS === 'ios' ? theme.spacing[3] : theme.spacing[2] },
  row: { flexDirection: 'row', alignItems: 'stretch', gap: theme.spacing[2] },
  fieldWrap: { flex: 1 },
  glassField: { flex: 1, borderRadius: SEARCH_BAR.radius },
  close: { flex: 1, minHeight: SEARCH_BAR.height, borderRadius: SEARCH_BAR.radius, paddingHorizontal: SEARCH_BAR.closePadding, justifyContent: 'center' },
  closeFill: { backgroundColor: theme.colors.fill },
}))

export default SearchBar
