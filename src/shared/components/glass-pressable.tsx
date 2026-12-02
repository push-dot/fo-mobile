import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { toBoxShadow } from '@/shared/utils'
import { useColors, useShadow, type Colors } from '@/theme'
import { DISABLED_OPACITY, PRESS_SCALE } from './constants'
import Glass from './glass'
import { useGlassSurface, useSheetGlassFill } from '@/shared/hooks/use-glass-surface'
import type { GlassPressableProps } from './types'

const GlassPressable = ({ children, style, contentStyle, glass = true, tint, fill = 'fill', pressedFill, disabled, dimOpacity = DISABLED_OPACITY, ...press }: GlassPressableProps) => {
  const c = useColors()
  const native = useGlassSurface() && glass
  const sheetFill = useSheetGlassFill()
  const sheetGlass = glass ? sheetFill : null
  const boxShadow = toBoxShadow(useShadow().glass)
  const dim = disabled ? styles.dim(dimOpacity) : null
  if (native) {
    return (
      <Glass interactive tint={tint} style={style}>
        <Pressable {...press} disabled={disabled} style={[styles.content, contentStyle, dim]}>
          {children}
        </Pressable>
      </Glass>
    )
  }
  return (
    <Pressable
      {...press}
      disabled={disabled}
      android_ripple={{ color: c[pressedFill ?? 'fill2'], foreground: true }}
      style={({ pressed }) => [styles.face(sheetGlass, sheetGlass ? boxShadow : undefined, fill ? (pressed && pressedFill ? pressedFill : fill) : null, pressed), style, dim]}
    >
      <View style={[styles.content, contentStyle]}>{children}</View>
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  content: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexGrow: 1 },
  dim: (opacity: number) => ({ opacity }),
  face: (sheetGlass: string | null, boxShadow: string | undefined, fill: keyof Colors | null, pressed: boolean) => ({
    overflow: 'hidden',
    backgroundColor: sheetGlass ?? (fill ? theme.colors[fill] : undefined),
    boxShadow,
    transform: [{ scale: pressed ? PRESS_SCALE : 1 }],
  }),
}))

export default GlassPressable
