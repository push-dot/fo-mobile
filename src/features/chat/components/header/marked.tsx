import { Fragment, useContext, useId } from 'react'
import { Text as RNText } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { WORD_JOINER } from '@/shared/utils'
import { onAccent } from '@/theme'
import { MARK_PAD } from '../../constants'
import { splitMarks } from '../../utils/find'
import MarkEdge from './mark-edge'
import MarkPad from './mark-pad'
import { FindDrawn, FindHighlight } from '../../hooks'
import type { MarkedProps } from '../../types'

const Marked = ({ text, itemId, current: lineCurrent }: MarkedProps) => {
  const { query, currentId } = useContext(FindHighlight)
  const drawn = useContext(FindDrawn)
  const id = useId()
  if (!query.trim()) return <>{text}</>
  const current = lineCurrent ?? itemId === currentId
  return (
    <>
      {splitMarks(text, query).map((mark, i) => {
        if (!mark.hit) return mark.text
        const key = `${id}:${i}`
        return (
          <Fragment key={i}>
            <MarkEdge markKey={key} side="left" />
            <RNText style={[current && styles.markOn, !drawn.has(key) && (current ? styles.fillOn : styles.fill)]}>
              <MarkPad pt={MARK_PAD.left} />
              {mark.text}
              <MarkPad pt={MARK_PAD.right} />
            </RNText>
            <MarkEdge markKey={key} side="right" />
            {WORD_JOINER}
          </Fragment>
        )
      })}
    </>
  )
}

const styles = StyleSheet.create((theme) => ({
  markOn: { color: onAccent },
  fill: { backgroundColor: theme.colors.acSoft },
  fillOn: { backgroundColor: theme.colors.ac },
}))

export default Marked
