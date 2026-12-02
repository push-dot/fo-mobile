import { View, useWindowDimensions } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { LEGAL_LAYOUT, ORDERED_BULLET } from '../constants'
import LegalBody from './legal-body'
import type { LegalListProps } from '../types'

const LegalList = ({ block }: LegalListProps) => {
  const markerWidth = Math.ceil(LEGAL_LAYOUT.markerWidth * useWindowDimensions().fontScale)
  return (
    <View style={styles.list}>
      {block.items.map((item, index) => (
        <View key={index} style={styles.item}>
          <Text v="b2" color="t2" style={[styles.line, styles.marker(markerWidth)]}>
            {block.ordered ? `${index + 1}.` : ORDERED_BULLET}
          </Text>
          <LegalBody flex>{item}</LegalBody>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  list: { gap: LEGAL_LAYOUT.listGap },
  item: { flexDirection: 'row' },
  line: { lineHeight: theme.type.b1.lineHeight },
  marker: (markerWidth: number) => ({ width: markerWidth + LEGAL_LAYOUT.markerOverhang, marginLeft: -LEGAL_LAYOUT.markerOverhang, paddingRight: LEGAL_LAYOUT.markerGap, textAlign: 'right' }),
}))

export default LegalList
