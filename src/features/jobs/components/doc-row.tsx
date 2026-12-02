import { Pressable, View } from 'react-native'
import { Text } from '@/shared/components'
import { displayName } from '@/shared/utils'
import { StyleSheet } from 'react-native-unistyles'
import type { DocRowProps } from '../types'
import { DOC_ROW_LAYOUT } from '../constants'

const DocRow = ({ doc, on, multi, onPress }: DocRowProps) => (
  <Pressable accessibilityRole={multi ? 'checkbox' : 'radio'} accessibilityState={{ checked: on }} onPress={onPress} style={styles.row}>
    <View style={[styles.radio, on ? styles.radioOn : styles.radioOff]} />
    <View style={styles.text}>
      <Text v="b1" weight="600" numberOfLines={1}>
        {displayName(doc.name)}
      </Text>
      {doc.note ? (
        <Text v="c1" color="t3">
          {doc.note}
        </Text>
      ) : null}
    </View>
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], minHeight: DOC_ROW_LAYOUT.rowMinHeight },
  radio: { width: DOC_ROW_LAYOUT.radioWidth, height: DOC_ROW_LAYOUT.radioHeight, borderRadius: DOC_ROW_LAYOUT.radioBorderRadius },
  radioOn: { borderWidth: DOC_ROW_LAYOUT.radioOnBorderWidth, borderColor: theme.colors.ac },
  radioOff: { borderWidth: DOC_ROW_LAYOUT.radioOffBorderWidth, borderColor: theme.colors.t4 },
  text: { flex: 1, minWidth: 0 },
}))

export default DocRow
