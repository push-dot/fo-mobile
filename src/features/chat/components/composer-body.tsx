import { useEffect, useRef, useState } from 'react'
import { useWindowDimensions, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { type } from '@/theme'
import { GlassField } from '@/shared/components'
import { useXlBoardText } from '@/shared/hooks/use-xl-chrome'
import { COMPOSER_COPY, COMPOSER_GEOMETRY, COMPOSER_PILL_HEIGHT, COMPOSER_ROW } from '../constants'
import { composerCanSend, lineCount } from '../utils/composer'
import { composerFontScale } from '../utils/composer-geometry'
import { settleComposerLayout } from '../utils/composer-layout'
import ComposerAttachment from './composer/composer-attachment'
import ComposerField from './composer/composer-field'
import type { ComposerProps } from '../types'
import ComposerSend from './composer/composer-send'
import ComposerStop from './composer/composer-stop'
import ComposerTool from './composer/composer-tool'

const Composer = ({ inputRef, onSend, working, onStop, onAttach, onMention, attachment, onClearAttachment, tools, sending, ...input }: ComposerProps) => {
  const xl = useXlBoardText()
  const { fontScale: system } = useWindowDimensions()
  const fontScale = composerFontScale(xl, system)
  const hasText = input.value.trim().length > 0
  const canSend = composerCanSend(input.value, sending, input.disabled)
  const showTools = tools ?? true
  const lineHeight = type.h3.lineHeight
  const [layout, setLayout] = useState(COMPOSER_ROW)
  if (!input.value && layout.box) setLayout(COMPOSER_ROW)
  const lines = useRef(1)
  useEffect(() => setLayout((l) => settleComposerLayout(l, lines.current, input.value.length)), [input.value.length])
  const box = layout.box
  const onHeight = (height: number) => {
    lines.current = lineCount(height, lineHeight, fontScale)
    setLayout((l) => settleComposerLayout(l, lines.current, input.value.length))
  }
  const plus = showTools ? <ComposerTool key="plus" icon="plus" label={COMPOSER_COPY.attach} onPress={onAttach} /> : null
  const mention = showTools ? <ComposerTool key="mention" icon="at" label={COMPOSER_COPY.mention} onPress={onMention} /> : null
  const field = (
    <View key="field" style={box ? styles.fieldBox : [styles.fieldRow, showTools && styles.fieldRowTools]}>
      <ComposerField input={input} inputRef={inputRef} xl={xl} fontScale={fontScale} lineHeight={lineHeight} onHeight={onHeight} />
    </View>
  )
  const action = working && !hasText ? <ComposerStop key="action" onPress={onStop} /> : <ComposerSend key="action" canSend={canSend} sending={sending} onPress={onSend} />
  return (
    <View pointerEvents={input.disabled ? 'none' : 'auto'} style={styles.body}>
      {attachment ? <ComposerAttachment name={attachment} onClear={onClearAttachment} /> : null}
      <View style={[styles.pill, box && styles.pillBox]}>
        <GlassField style={[StyleSheet.absoluteFill, styles.pillFill]}>{null}</GlassField>
        {box ? [field, <View key="bar" style={styles.bar}>{plus}<View style={styles.spacer} />{mention}{action}</View>] : [plus, field, mention, action]}
      </View>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  fieldBox: { paddingHorizontal: theme.spacing[3], paddingTop: theme.spacing[2] },
  fieldRow: { flex: 1, minHeight: COMPOSER_GEOMETRY.row, justifyContent: 'center', paddingHorizontal: theme.spacing[3] },
  fieldRowTools: { paddingHorizontal: theme.spacing[1] },
  body: { gap: theme.spacing[2] },
  pill: { flexDirection: 'row', alignItems: 'flex-end', padding: COMPOSER_GEOMETRY.pillPad, borderRadius: COMPOSER_PILL_HEIGHT / 2 },
  pillBox: { flexDirection: 'column', alignItems: 'stretch' },
  pillFill: { borderRadius: COMPOSER_PILL_HEIGHT / 2 },
  bar: { flexDirection: 'row', alignItems: 'center' },
  spacer: { flex: 1 },
}))


export default Composer
