import { Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { displayName } from '@/shared/utils'
import Pick from '../pick'
import { QS_DOC_ROW_LAYOUT } from '../../constants'
import type { DocRowProps } from '../../types'

const DocRow = ({ fileName, on, onPress }: DocRowProps) => (
  <Pressable accessibilityRole="radio" accessibilityState={{ selected: on }} onPress={onPress} style={styles.docRow}>
    <Pick on={on} />
    <Text v="b2" numberOfLines={1} style={styles.flex}>
      {displayName(fileName)}
    </Text>
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  docRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], minHeight: QS_DOC_ROW_LAYOUT.docRowMinHeight, paddingHorizontal: theme.spacing[1] },
  flex: { flex: 1 },
}))

export default DocRow
