import { Platform } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { hitSlopTo, type, useColors } from '@/theme'
import { CHIP_HEIGHT, CHIP_PADDING, CHIP_TRAIL, CHIP_ICON } from './constants'
import GlassPressable from './glass-pressable'
import Icon from './icon'
import Text from './text'
import type { ChipProps } from './types'

const Chip = ({ label, on, onPress, onLongPress, check, trail, lead, icon, sheet, fit }: ChipProps) => {
  const c = useColors()
  const ich = !!sheet && Platform.OS === 'ios'
  const height = fit?.height ?? (ich ? CHIP_HEIGHT.sheet : CHIP_HEIGHT.regular)
  const fg = on ? c.bg : Platform.OS === 'ios' ? c.t1 : c.t2
  return (
    <GlassPressable
      accessibilityRole="button"
      accessibilityState={{ selected: !!on }}
      onPress={onPress}
      onLongPress={onLongPress}
      hitSlop={hitSlopTo(height)}
      glass={false}
      fill={on ? 't1' : ich ? 'paper' : 'fill'}
      style={styles.chip(height, ich)}
      contentStyle={styles.content(lead ? CHIP_PADDING.leadInset : ich && on && check === true ? CHIP_PADDING.checked : (fit?.padding ?? CHIP_PADDING.side), fit?.padding ?? CHIP_PADDING.side, !!(lead || trail === 'remove'))}
    >
      {lead}
      {icon ? <Icon name={icon} size={CHIP_ICON.lead} color={fg} /> : null}
      {check === true && on ? <Icon name="check" size={ich ? CHIP_ICON.checkSheet : CHIP_ICON.check} color={fg} /> : null}
      <Text v="c1" weight={ich ? '400' : '600'} style={styles.label(ich, fg)} numberOfLines={1}>
        {label}
      </Text>
      {check === 'end' && on ? <Icon name="check" size={CHIP_ICON.check} color={fg} /> : null}
      {trail ? <Icon name={CHIP_TRAIL[trail].name} size={CHIP_TRAIL[trail].size} color={fg} /> : null}
    </GlassPressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  content: (paddingLeft: number, paddingRight: number, wide: boolean) => ({ paddingLeft, paddingRight, gap: wide ? theme.spacing[2] : theme.spacing[1] }),
  chip: (height: number, round: boolean) => ({ minHeight: height, borderRadius: round ? height / 2 : theme.radius.chip, maxWidth: '100%' }),
  label: (ich: boolean, color: string) => ({ fontSize: ich ? type.b2.fontSize : CHIP_ICON.label, color, flexShrink: 1 }),
}))

export default Chip
