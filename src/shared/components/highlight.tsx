import { matchHangul } from '@push/shared'
import { Text as RNText } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { fontFor, fontWeights, type Weight } from '@/theme'
import type { HighlightProps } from './types'

const bolder = (w: Weight): Weight => (Number(w) >= fontWeights.w6 ? '800' : '700')

const Highlight = ({ text, q, weight = '400' }: HighlightProps) => {
  const m = q ? matchHangul(text, q) : null
  if (!m) return <>{text}</>
  return (
    <>
      {text.slice(0, m.start)}
      <RNText style={styles.match(bolder(weight))}>{text.slice(m.start, m.end)}</RNText>
      {text.slice(m.end)}
    </>
  )
}

const styles = StyleSheet.create((theme) => ({
  match: (weight: Weight) => ({ color: theme.colors.t1, ...fontFor(weight) }),
}))

export default Highlight
