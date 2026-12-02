import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { NOTE_LAYOUT } from '../constants'
import type { NoteProps } from '../types'

const Note = ({ children, spaced }: NoteProps) => (
  <Text v="c2" color="t3" style={[styles.note, spaced && styles.spaced]}>
    {children}
  </Text>
)

const styles = StyleSheet.create((theme) => ({
  note: { paddingHorizontal: theme.spacing[6], paddingTop: theme.spacing[2], lineHeight: NOTE_LAYOUT.noteLineHeight },
  spaced: { paddingBottom: theme.spacing[3] },
}))

export default Note
