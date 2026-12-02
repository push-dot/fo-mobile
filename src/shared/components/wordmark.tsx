import { StyleSheet } from 'react-native-unistyles'
import { WORDMARK } from './constants'
import Text from './text'
import type { WordmarkProps } from './types'

const { trackEm: TRACK_EM, boardDrop: BOARD_DROP, boardSize: BOARD_SIZE } = WORDMARK

const lineHeightOf = (size: number) => (size === BOARD_SIZE ? WORDMARK.boardLineHeight : Math.round((size * WORDMARK.lineNum) / WORDMARK.lineDen))

const Wordmark = ({ size = BOARD_SIZE }: WordmarkProps) => (
  <Text v="h1" style={styles.word(size)}>
    Push<Text v="h1" style={styles.dot(size)}>.</Text>
  </Text>
)

const styles = StyleSheet.create((theme) => ({
  word: (size: number) => ({ fontSize: size, lineHeight: lineHeightOf(size), letterSpacing: size * TRACK_EM, top: size === BOARD_SIZE ? BOARD_DROP : 0, position: 'relative' }),
  dot: (size: number) => ({ fontSize: size, lineHeight: lineHeightOf(size), letterSpacing: size * TRACK_EM, color: theme.colors.ac }),
}))

export default Wordmark
