import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, EmptyArea, Text } from '@/shared/components'
import type { MaterialsNoteProps } from '../types'
import { MATERIALS_NOTE_LAYOUT } from '../constants'

const MaterialsNote = ({ title, body, action, alert }: MaterialsNoteProps) => (
  <EmptyArea>
    <View accessibilityRole={alert ? 'alert' : undefined} style={styles.note}>
      <Text v="h3" style={styles.center}>
        {title}
      </Text>
      <Text v="b2" color="t3" style={styles.center}>
        {body}
      </Text>
      {action ? <Button label={action.label} variant="secondary" size="sm" onPress={action.onPress} style={styles.action} /> : null}
    </View>
  </EmptyArea>
)

const styles = StyleSheet.create((theme) => ({
  note: { alignItems: 'center', gap: theme.spacing[2], paddingHorizontal: MATERIALS_NOTE_LAYOUT.notePaddingHorizontal },
  center: { textAlign: 'center' },
  action: { marginTop: theme.spacing[3] },
}))

export default MaterialsNote
