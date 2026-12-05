import { TextInput, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { GlassButton, Icon, Spinner } from '@/shared/components'
import { useKeyboardHeight } from '@/shared/hooks/use-keyboard-height'
import { fontFor, useColors } from '@/theme'
import { LINK_CHECKING_LABEL, SEARCH_CLOSE, SEARCH_PLACEHOLDER, NEW_FIELD_XL_FONT, SEARCH_INPUT_BAR_LAYOUT, ACTION_ICON } from '../../constants'
import FieldShell from './field-shell'
import type { SearchInputBarProps } from '../../types'

const SearchInputBar = ({ value, waiting, xl, onChange, onClose }: SearchInputBarProps) => {
  const c = useColors()
  const insets = useSafeAreaInsets()
  const keyboard = useKeyboardHeight()
  return (
    <View style={styles.searchBar(keyboard > 0 ? 0 : insets.bottom)}>
      <FieldShell xl={xl} grow>
        <Icon name="search" size={SEARCH_INPUT_BAR_LAYOUT.searchIconSize} color="t3" />
        <TextInput
          autoFocus
          value={value}
          onChangeText={waiting ? undefined : onChange}
          caretHidden={waiting}
          placeholder={waiting ? undefined : SEARCH_PLACEHOLDER}
          placeholderTextColor={c.t3}
          accessibilityLabel={waiting ? LINK_CHECKING_LABEL : SEARCH_PLACEHOLDER}
          autoCapitalize="none"
          autoCorrect={false}
          accessibilityRole="search"
          returnKeyType="search"
          allowFontScaling={!xl}
          style={[styles.input(xl ? NEW_FIELD_XL_FONT : null), fontFor('400')]}
        />
        {waiting ? <Spinner size={SEARCH_INPUT_BAR_LAYOUT.spinnerSize} color="ac" /> : null}
      </FieldShell>
      <GlassButton circle iconSize={SEARCH_INPUT_BAR_LAYOUT.glassButtonIconSize} actions={[{ icon: ACTION_ICON.close, label: SEARCH_CLOSE, onPress: onClose }]} />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  searchBar: (insetBottom: number) => ({ flexDirection: 'row', alignItems: 'center', gap: SEARCH_INPUT_BAR_LAYOUT.searchBarGap, paddingTop: theme.spacing[2], paddingHorizontal: theme.spacing[4], paddingBottom: SEARCH_INPUT_BAR_LAYOUT.searchBarPaddingBottom + insetBottom }),
  input: (xlFont: number | null) => {
    const fontSize = xlFont ?? theme.type.b1.fontSize
    return { flex: 1, color: theme.colors.t1, fontSize, letterSpacing: (theme.type.b1.letterSpacing / theme.type.b1.fontSize) * fontSize, paddingVertical: 0 }
  },
}))

export default SearchInputBar
