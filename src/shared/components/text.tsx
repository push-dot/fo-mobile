import { Platform, Text as RNText } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { fontFor, type, type Colors } from '@/theme'
import { TEXT_LINE_EPSILON } from './constants'
import { boardTracking, joinWords } from './text-words'
import type { TextProps } from './types'

const Text = ({ v = 'b2', color = 't1', weight, style, children, ...rest }: TextProps) => {
  const t = type[v]
  const flat = StyleSheet.flatten(style)
  const lineHeight = flat?.lineHeight ?? t.lineHeight
  const fontSize = flat?.fontSize ?? t.fontSize
  const letterSpacing = (t.letterSpacing / t.fontSize) * fontSize + boardTracking(fontSize)
  const { children: joined, label } = joinWords(children)
  return (
    <RNText
      lineBreakStrategyIOS="hangul-word"
      {...rest}
      accessibilityLabel={rest.accessibilityLabel ?? label}
      style={[styles.text(t.fontSize, letterSpacing, color, weight ?? t.weight), style, styles.line(lineHeight - (Platform.OS === 'ios' ? TEXT_LINE_EPSILON.ios : TEXT_LINE_EPSILON.other))]}
    >
      {joined}
    </RNText>
  )
}

const styles = StyleSheet.create((theme) => ({
  text: (fontSize: number, letterSpacing: number, color: keyof Colors, weight: Parameters<typeof fontFor>[0]) => ({ fontSize, letterSpacing, color: theme.colors[color], ...fontFor(weight) }),
  line: (lineHeight: number) => ({ lineHeight }),
}))

export default Text
