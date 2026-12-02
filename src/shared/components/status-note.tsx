import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import Button from './button'
import EmptyArea from './empty-area'
import Text from './text'
import type { StatusNoteProps } from './types'
import { STATUS_NOTE_SIDE } from './constants'

const StatusNote = ({ lines, action, style, anchored = false }: StatusNoteProps) => {
  const note = (
    <View style={[styles.note, style]}>
      <Text v="b1" color="t2" style={styles.text}>
        {lines.join('\n')}
      </Text>
      {action ? (
        <View style={styles.action}>
          <Button label={action.label} variant="secondary" size="pill" onPress={action.onPress} />
        </View>
      ) : null}
    </View>
  )
  return anchored ? <EmptyArea>{note}</EmptyArea> : note
}

const styles = StyleSheet.create((theme) => ({
  note: { alignItems: 'center', paddingHorizontal: STATUS_NOTE_SIDE, gap: theme.spacing[2] },
  text: { textAlign: 'center' },
  action: { marginTop: theme.spacing[3] },
}))

export default StatusNote
