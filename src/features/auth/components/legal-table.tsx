import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { LEGAL_LAYOUT } from '../constants'
import { tableCell } from '../utils/legal'
import type { LegalTableProps } from '../types'

const LegalTable = ({ block }: LegalTableProps) => (
  <View style={styles.card}>
    {block.rows.map((row, index) => (
      <View key={index} accessible style={[styles.row, index ? styles.rowDivider : null]}>
        <Text v="b2" weight="600">
          {row[0]}
        </Text>
        {row.slice(1).map((value, column) => (
          <Text key={column} v="c1" color="t2" style={styles.detail}>
            {tableCell(block.columns, column, value)}
          </Text>
        ))}
      </View>
    ))}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  card: { borderRadius: theme.radius.md, backgroundColor: theme.colors.bg2, paddingHorizontal: theme.spacing[4], paddingVertical: theme.spacing[1] },
  row: { paddingVertical: LEGAL_LAYOUT.rowPadding, gap: theme.spacing[1], borderTopWidth: 0, borderTopColor: theme.colors.line },
  rowDivider: { borderTopWidth: StyleSheet.hairlineWidth },
  detail: { lineHeight: LEGAL_LAYOUT.cardLine },
}))

export default LegalTable
