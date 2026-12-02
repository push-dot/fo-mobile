import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Mascot, Text } from '@/shared/components'
import { largeType } from '@/theme'
import { HEADER_PILL } from '../../constants'
import type { HeaderNameButtonProps } from '../../types'
import { profileLabel } from '../../utils/copy'
import HeaderLamp from '../header/header-lamp'

const HeaderNameButton = ({ name, color, light, xl, height, filled, onPress }: HeaderNameButtonProps) => (
  <Pressable accessibilityRole="button" accessibilityLabel={profileLabel(name)} onPress={onPress} style={[styles.pill(xl, height), styles.name, filled && styles.nameFill]}>
    <View style={styles.mascot}>
      <Mascot size={HEADER_PILL.mascot} state="idle" motion={{ mode: 'still' }} color={color} />
      <HeaderLamp light={light} />
    </View>
    <Text v="b1" weight="700" numberOfLines={1} allowFontScaling={!xl} style={[styles.label, xl && styles.labelXl]}>
      {name}
    </Text>
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  pill: (xl: boolean, height: number) => ({ alignSelf: 'center', maxWidth: xl ? HEADER_PILL.maxXl : HEADER_PILL.max, height, borderRadius: height / 2 }),
  name: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], paddingLeft: HEADER_PILL.padLeft, paddingRight: HEADER_PILL.padRight, backgroundColor: 'transparent' },
  nameFill: { backgroundColor: theme.colors.fill },
  mascot: { width: HEADER_PILL.mascot, height: HEADER_PILL.mascot },
  label: { flexShrink: 1 },
  labelXl: { fontSize: largeType.b2.fontSize, lineHeight: largeType.b2.lineHeight },
}))

export default HeaderNameButton
