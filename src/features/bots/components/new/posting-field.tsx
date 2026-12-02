import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text, WordClampText } from '@/shared/components'
import { CLEAR_LABEL, SEARCH_PLACEHOLDER, POSTING_FIELD_DISABLED, NEW_FIELD_XL_FONT, NEW_FIELD_XL_LINE, POSTING_FIELD_LAYOUT } from '../../constants'
import type { PostingFieldProps } from '../../types'
import { pickedLine } from '../../utils'
import FieldShell from './field-shell'

const PostingField = ({ posting, creating, xl, onFocus, onClear }: PostingFieldProps) => (
  <View style={creating && styles.dim}>
    <FieldShell xl={xl}>
      {posting ? (
        <>
          <Icon name="search" size={POSTING_FIELD_LAYOUT.searchIconSize} color="t3" />
          <Pressable accessibilityRole="button" accessibilityLabel={pickedLine(posting)} onPress={creating ? undefined : onFocus} style={styles.flex}>
            <WordClampText lines={1} ellipsis="inline" allowFontScaling={!xl} style={styles.fieldType(xl)}>
              {pickedLine(posting)}
            </WordClampText>
          </Pressable>
          {creating ? null : (
            <Pressable accessibilityRole="button" accessibilityLabel={CLEAR_LABEL} onPress={onClear} style={styles.clearHit}>
              <View style={styles.clearDot}>
                <Icon name="x" size={POSTING_FIELD_LAYOUT.xIconSize} color="t2" />
              </View>
            </Pressable>
          )}
        </>
      ) : (
        <Pressable accessibilityRole="button" accessibilityLabel={SEARCH_PLACEHOLDER} onPress={onFocus} style={styles.fieldPress}>
          <Icon name="search" size={POSTING_FIELD_LAYOUT.searchIconSize} color="t3" />
          <Text color="t3" allowFontScaling={!xl} style={[styles.flex, styles.fieldType(xl)]}>
            {SEARCH_PLACEHOLDER}
          </Text>
        </Pressable>
      )}
    </FieldShell>
  </View>
)

const styles = StyleSheet.create((theme) => ({
  flex: { flex: 1 },
  dim: { opacity: POSTING_FIELD_DISABLED },
  fieldPress: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  fieldType: (xl: boolean) => ({ fontSize: xl ? NEW_FIELD_XL_FONT : theme.type.b1.fontSize, lineHeight: xl ? NEW_FIELD_XL_LINE : theme.type.b1.lineHeight }),
  clearHit: { width: POSTING_FIELD_LAYOUT.clearHitWidth, height: POSTING_FIELD_LAYOUT.clearHitHeight, marginRight: POSTING_FIELD_LAYOUT.clearHitMarginRight, alignItems: 'center', justifyContent: 'center' },
  clearDot: { width: POSTING_FIELD_LAYOUT.clearDotWidth, height: POSTING_FIELD_LAYOUT.clearDotHeight, borderRadius: POSTING_FIELD_LAYOUT.clearDotBorderRadius, backgroundColor: theme.colors.fill2, alignItems: 'center', justifyContent: 'center' },
}))

export default PostingField
