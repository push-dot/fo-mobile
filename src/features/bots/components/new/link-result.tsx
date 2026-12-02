import { Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import type { LinkResultProps } from '../../types'
import { pickedLine } from '../../utils'
import { RESULT_ROW_TITLE, LINK_RESULT_LAYOUT } from '../../constants'

const LinkResult = ({ posting, meta, host, onPress }: LinkResultProps) => (
  <Pressable accessibilityRole="button" onPress={() => onPress(posting)} style={[styles.rowTitle, styles.card]}>
    <Text weight="600" numberOfLines={LINK_RESULT_LAYOUT.textNumberOfLines} style={styles.rowTitleText}>
      {pickedLine(posting)}
    </Text>
    <Text color="t3" style={styles.meta}>
      {meta}
    </Text>
    <Text color="t3" numberOfLines={1} style={styles.host}>
      {host}
    </Text>
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  rowTitle: { justifyContent: 'center', gap: LINK_RESULT_LAYOUT.rowTitleGap, paddingVertical: LINK_RESULT_LAYOUT.rowTitlePaddingVertical, paddingHorizontal: theme.spacing[4] },
  rowTitleText: { fontSize: RESULT_ROW_TITLE, lineHeight: theme.type.b2.lineHeight },
  card: { marginTop: theme.spacing[2], marginHorizontal: theme.spacing[4], borderRadius: theme.radius.lg, backgroundColor: theme.colors.bg2 },
  meta: { fontSize: theme.type.c1.fontSize, lineHeight: theme.type.c1.lineHeight },
  host: { fontSize: theme.type.c2.fontSize, lineHeight: theme.type.c2.lineHeight },
}))

export default LinkResult
