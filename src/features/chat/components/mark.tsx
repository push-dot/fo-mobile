import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { onAccent } from '@/theme'
import { MARK_DEFAULT_SIZE } from '../constants'
import { markShape } from '../utils/mark-shape'
import type { MarkProps } from '../types'

const Mark = ({ text, color, size = MARK_DEFAULT_SIZE, round }: MarkProps) => {
  const shape = markShape(size, round)
  return (
    <View style={styles.mark(size, shape.radius, round ? undefined : color)}>
      <Text weight={round ? '700' : '800'} style={styles.text(size, shape.font, !!round)}>
        {text}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  mark: (size: number, radius: number, color?: string) => ({ width: size, height: size, borderRadius: radius, backgroundColor: color ?? theme.colors.t1, alignItems: 'center', justifyContent: 'center' }),
  text: (size: number, fontSize: number, round: boolean) => ({ color: round ? theme.colors.bg : onAccent, fontSize, lineHeight: size / 2 }),
}))

export default Mark
