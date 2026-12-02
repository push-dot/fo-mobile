import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon } from '@/shared/components'
import { onAccent } from '@/theme'
import { MARK, MARK_DOT, MARK_ICON_INSET, CHOICE_MARK_LAYOUT } from './constants'
import type { ChoiceMarkProps } from './types'

const ChoiceMark = ({ checked, multi }: ChoiceMarkProps) => (
  <View style={[styles.mark, checked ? styles.markOn : styles.markOff]}>
    {checked ? multi ? <Icon name="check" size={MARK - MARK_ICON_INSET} color={onAccent} /> : <View style={styles.dot} /> : null}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  mark: { width: MARK, height: MARK, borderRadius: MARK / 2, borderColor: theme.colors.t3, alignItems: 'center', justifyContent: 'center' },
  markOn: { borderWidth: 0, backgroundColor: theme.colors.ac },
  markOff: { borderWidth: CHOICE_MARK_LAYOUT.markOffBorderWidth, backgroundColor: 'transparent' },
  dot: { width: MARK_DOT, height: MARK_DOT, borderRadius: MARK_DOT / 2, backgroundColor: onAccent },
}))

export default ChoiceMark
