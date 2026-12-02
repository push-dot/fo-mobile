import { useState } from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { type } from '@/theme'
import { clampLines, dotted, longestFit } from '@/shared/utils'
import { WORD_CLAMP_SPACE_EM, WORD_CLAMP } from './constants'
import Text from './text'
import type { WordClampFit, WordClampLayout, WordClampTextProps } from './types'

const WordClampText = ({ children: text, lines, ellipsis, wrapperStyle, style, ...rest }: WordClampTextProps) => {
  const [laid, setLaid] = useState<WordClampLayout | null>(null)
  const [fitted, setFitted] = useState<WordClampFit | null>(null)
  const kept = laid?.text === text ? clampLines(laid.lines, lines) : null
  const last = kept?.at(-1)
  const candidates = ellipsis === 'line' && last !== undefined ? dotted(last) : null
  const fontSize = StyleSheet.flatten(style)?.fontSize ?? type[rest.v ?? 'b2'].fontSize
  return (
    <View style={wrapperStyle} accessible={kept ? true : undefined} accessibilityLabel={kept ? text : undefined}>
      <Text
        {...rest}
        accessible={false}
        importantForAccessibility="no-hide-descendants"
        pointerEvents="none"
        style={[style, styles.measure]}
        onTextLayout={(e) => setLaid({ text, lines: e.nativeEvent.lines.map((line) => line.text), widest: Math.max(...e.nativeEvent.lines.map((line) => line.width)) })}
      >
        {text}
      </Text>
      {candidates && laid ? (
        <View pointerEvents="none" style={styles.probe}>
          <Text
            {...rest}
            accessible={false}
            importantForAccessibility="no-hide-descendants"
            style={style}
            onTextLayout={(e) => setFitted({ text, line: longestFit(candidates, e.nativeEvent.lines.map((line) => line.width), laid.widest + WORD_CLAMP_SPACE_EM * fontSize) })}
          >
            {candidates.join('\n')}
          </Text>
        </View>
      ) : null}
      {kept && last !== undefined ? (
        ellipsis === 'line' ? (
          <>
            {kept.slice(0, -1).map((line, i) => (
              <Text key={i} {...rest} style={style}>
                {line.trimEnd()}
              </Text>
            ))}
            <Text {...rest} numberOfLines={1} style={style}>
              {fitted?.text === text ? fitted.line : `${last.trimEnd()}…`}
            </Text>
          </>
        ) : ellipsis === 'inline' ? (
          <Text {...rest} numberOfLines={1} style={style}>
            {`${last}…`}
          </Text>
        ) : (
          <>
            {kept.slice(0, -1).map((line, i) => (
              <Text key={i} {...rest} style={style}>
                {line.trimEnd()}
              </Text>
            ))}
            <View style={styles.row}>
              <Text {...rest} style={style}>
                {last.trimEnd()}
              </Text>
              <View style={styles.zero}>
                <Text {...rest} numberOfLines={1} style={[style, styles.ellipsis]}>
                  …
                </Text>
              </View>
            </View>
          </>
        )
      ) : (
        <Text {...rest} numberOfLines={lines} style={style}>
          {text}
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create(() => ({
  measure: { position: 'absolute', left: 0, right: 0, opacity: 0 },
  probe: { position: 'absolute', left: 0, width: WORD_CLAMP.probeWidth, opacity: 0 },
  row: { flexDirection: 'row' },
  zero: { width: 0 },
  ellipsis: { width: WORD_CLAMP.ellipsisWidth, textAlign: 'left' },
}))

export default WordClampText
