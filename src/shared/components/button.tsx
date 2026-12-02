import { StyleSheet } from 'react-native-unistyles'
import { onAccent, platformTheme, useColors } from '@/theme'
import { BUTTON_GAP, BUTTON_SIZES, BUTTON_VARIANTS, PENDING_OPACITY } from './constants'
import GlassPressable from './glass-pressable'
import Icon from './icon'
import Text from './text'
import type { ButtonProps } from './types'

const Button = ({ label, onPress, variant = 'primary', size = 'lg', icon, paddingX, weight, disabled, pending, glass, style }: ButtonProps) => {
  const c = useColors()
  const s = BUTTON_SIZES[size]
  const v = BUTTON_VARIANTS[variant]
  const fg = v.ink === 'accent' ? onAccent : c.t1
  return (
    <GlassPressable
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || pending, busy: pending }}
      disabled={disabled || pending}
      dimOpacity={pending ? PENDING_OPACITY : undefined}
      onPress={onPress}
      glass={glass ?? false}
      fill={v.fill}
      pressedFill={v.pressedFill}
      style={[styles.shape(s.minHeight, typeof s.radius === 'number' ? s.radius : platformTheme[s.radius]), style]}
      contentStyle={styles.content(paddingX ?? s.paddingHorizontal)}
    >
      {icon ? <Icon name={icon} size={s.icon} color={fg} /> : null}
      <Text v={s.text} weight={weight ?? '700'} style={styles.label(fg, s.fontSize)}>
        {label}
      </Text>
    </GlassPressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  shape: (minHeight: number, borderRadius: number) => ({ minHeight, borderRadius }),
  content: (paddingHorizontal: number) => ({ paddingHorizontal, paddingVertical: theme.spacing[2], gap: BUTTON_GAP }),
  label: (color: string, fontSize: number) => ({ color, fontSize }),
}))

export default Button
