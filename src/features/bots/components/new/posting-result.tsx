import { Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Highlight, Text } from '@/shared/components'
import type { PostingResultProps } from '../../types'
import { pickedLine } from '../../utils'
import { RESULT_ROW_TITLE, POSTING_RESULT_LAYOUT } from '../../constants'

const PostingResult = ({ row, query, onPress }: PostingResultProps) => (
  <Pressable accessibilityRole="button" onPress={() => onPress(row)} style={[styles.rowTitle, styles.card]}>
    <Text v="b1" weight="600" style={styles.rowTitleText}>
      <Highlight text={pickedLine(row)} q={query} weight="600" />
    </Text>
    <Text color="t3" style={styles.meta}>
      {row.meta}
    </Text>
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  rowTitle: { justifyContent: 'center', gap: POSTING_RESULT_LAYOUT.rowTitleGap, paddingVertical: POSTING_RESULT_LAYOUT.rowTitlePaddingVertical, paddingHorizontal: theme.spacing[4] },
  rowTitleText: { fontSize: RESULT_ROW_TITLE, lineHeight: theme.type.b2.lineHeight },
  card: { marginTop: theme.spacing[2], marginHorizontal: theme.spacing[4], borderRadius: theme.radius.lg, backgroundColor: theme.colors.bg2 },
  meta: { fontSize: theme.type.c1.fontSize, lineHeight: theme.type.c1.lineHeight },
}))

export default PostingResult
