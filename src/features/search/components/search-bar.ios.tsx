import { Stack, router, useNavigation } from 'expo-router'
import { useEffect, useRef } from 'react'
import { Pressable, TextInput, View, useWindowDimensions, type TextInputInstance } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, nativeHeaderOptions, textBarItem } from '../../../shared/components'
import { inputReset } from '@/shared/components/text-field-metrics'
import { fontFor, type, useColors } from '../../../theme'

const BAR_MARGIN = 16
const CLOSE_WIDTH = 64
const GAP = 10
const ITEM_INSETS = 26

const SearchBar = ({ value, onChange, onSubmit }: { value: string; onChange: (v: string) => void; onSubmit: () => void }) => {
  const c = useColors()
  const { width } = useWindowDimensions()
  const input = useRef<TextInputInstance>(null)
  const navigation = useNavigation()
  useEffect(
    () =>
      navigation.addListener('transitionEnd' as never, (e: { data?: { closing?: boolean } }) => {
        if (!e.data?.closing) input.current?.focus()
      }),
    [navigation],
  )
  const field = (
    <View style={styles.field(width - BAR_MARGIN * 2 - CLOSE_WIDTH - GAP - ITEM_INSETS)}>
      <Icon name="search" size={18} color="t3" />
      <TextInput
        ref={input}
        value={value}
        onChangeText={onChange}
        onSubmitEditing={onSubmit}
        placeholder="회사, 직무, 기술 검색"
        placeholderTextColor={c.t3}
        returnKeyType="search"
        autoCorrect={false}
        autoCapitalize="none"
        accessibilityLabel="검색어"
        style={styles.input}
      />
      {value ? (
        <Pressable accessibilityRole="button" accessibilityLabel="검색어 지우기" onPress={() => onChange('')} hitSlop={12}>
          <View style={styles.clear}>
            <Icon name="x" size={12} color={c.bg} />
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
          textBarItem(c, '닫기', () => router.back(), { fontSize: type.b1.fontSize, width: CLOSE_WIDTH, separate: true }),
        ],
      }}
    />
  )
}

const styles = StyleSheet.create((theme) => ({
  field: (width: number) => ({ width, height: 44, flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], paddingHorizontal: theme.spacing[4] }),
  input: {
    flex: 1,
    fontSize: theme.type.b1.fontSize,
    letterSpacing: theme.type.b1.letterSpacing,
    color: theme.colors.t1,
    ...inputReset,
    ...fontFor('400'),
  },
  clear: { width: 20, height: 20, borderRadius: theme.radius.pill, backgroundColor: theme.colors.t4, alignItems: 'center', justifyContent: 'center' },
}))

export default SearchBar
