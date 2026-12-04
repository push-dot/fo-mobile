import { Stack, router, useNavigation } from 'expo-router'
import { useEffect, useRef } from 'react'
import { Pressable, TextInput, View, useWindowDimensions, type TextInputInstance } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { CLOSE_LABEL, Icon, nativeHeaderOptions, textBarItem } from '@/shared/components'
import { inputReset } from '@/shared/components/text-field-metrics'
import { fontFor, type, useColors } from '@/theme'
import { CLEAR_QUERY_LABEL, SEARCH_BAR, SEARCH_INPUT_LABEL, SEARCH_PLACEHOLDER, SEARCH_BAR_IOS_LAYOUT } from '../constants'
import type { SearchBarProps, TransitionEndEvent } from '../types'

const { barMargin: BAR_MARGIN, closeWidth: CLOSE_WIDTH, gap: GAP, itemInsets: ITEM_INSETS } = SEARCH_BAR

const SearchBar = ({ value, onChange, onSubmit }: SearchBarProps) => {
  const c = useColors()
  const { width } = useWindowDimensions()
  const input = useRef<TextInputInstance>(null)
  const navigation = useNavigation()
  useEffect(
    () =>
      navigation.addListener('transitionEnd' as never, (e: TransitionEndEvent) => {
        if (!e.data?.closing) input.current?.focus()
      }),
    [navigation],
  )
  const field = (
    <View style={styles.field(width - BAR_MARGIN * 2 - CLOSE_WIDTH - GAP - ITEM_INSETS)}>
      <Icon name="search" size={SEARCH_BAR_IOS_LAYOUT.searchIconSize} color="t3" />
      <TextInput
        ref={input}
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
        <Pressable accessibilityRole="button" accessibilityLabel={CLEAR_QUERY_LABEL} onPress={() => onChange('')} hitSlop={SEARCH_BAR_IOS_LAYOUT.pressableHitSlop}>
          <View style={styles.clear}>
            <Icon name="x" size={SEARCH_BAR_IOS_LAYOUT.xIconSize} color={c.bg} />
          </View>
        </Pressable>
      ) : null}
    </View>
  )
  return (
    <Stack.Screen
      options={{
        ...nativeHeaderOptions(c),
        headerBackVisible: false,
        unstable_headerRightItems: () => [
          { type: 'custom', element: field },
          { type: 'spacing', spacing: GAP },
          textBarItem(c, CLOSE_LABEL, () => router.back(), { fontSize: type.b1.fontSize, width: CLOSE_WIDTH, separate: true }),
        ],
      }}
    />
  )
}

const styles = StyleSheet.create((theme) => ({
  field: (width: number) => ({ width, height: SEARCH_BAR.height, flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], paddingHorizontal: theme.spacing[4] }),
  input: {
    flex: 1,
    fontSize: theme.type.b1.fontSize,
    letterSpacing: theme.type.b1.letterSpacing,
    color: theme.colors.t1,
    ...inputReset,
    ...fontFor('400'),
  },
  clear: { width: SEARCH_BAR.clearDot, height: SEARCH_BAR.clearDot, borderRadius: theme.radius.pill, backgroundColor: theme.colors.t4, alignItems: 'center', justifyContent: 'center' },
}))

export default SearchBar
