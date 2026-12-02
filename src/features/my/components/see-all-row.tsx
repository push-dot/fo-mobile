import { Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import type { SeeAllRowProps } from '../types'

const SeeAllRow = ({ label, onPress, divided }: SeeAllRowProps) => (
  <Pressable accessibilityRole="button" onPress={onPress} style={[divided && styles.divided, styles.row]}>
    <Text v="b2" weight="600" color="t2">
      {label}
    </Text>
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  row: { paddingVertical: theme.spacing[4], paddingHorizontal: theme.spacing[5] },
  divided: { marginTop: theme.spacing[1], borderTopWidth: 1, borderTopColor: theme.colors.line },
}))

export default SeeAllRow
