import type { ReactNode } from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import ReviewParts from './review-parts'
import type { ReviewKind, ReviewRow, ReviewPlainProps } from '../../types'
import { REVIEW_PLAIN_LAYOUT } from '../../constants'

const first = (row: ReviewRow) => row.parts[0]!.text

const VIEWS: Record<ReviewKind, (row: ReviewRow) => ReactNode> = {
  title: (row) => (
    <Text v="h2" style={styles.title}>
      {first(row)}
    </Text>
  ),
  headline: (row) => (
    <Text v="c1" color="t3" style={styles.headline}>
      {first(row)}
    </Text>
  ),
  section: (row) => (
    <Text v="c2" color="t3" weight="600" style={styles.section}>
      {first(row)}
    </Text>
  ),
  role: (row) => (
    <View style={[styles.line, styles.role]}>
      <Text v="b2" weight="600" style={[styles.body, styles.shrink]}>
        {first(row)}
      </Text>
      <Text v="c2" color="t3">
        {row.date}
      </Text>
    </View>
  ),
  text: (row) => (
    <View style={styles.plain}>
      <ReviewParts row={row} />
    </View>
  ),
}

const ReviewPlain = ({ row }: ReviewPlainProps) => (VIEWS[row.kind] ?? VIEWS.text)(row)

const styles = StyleSheet.create((theme) => ({
  body: { fontSize: REVIEW_PLAIN_LAYOUT.bodyFontSize, lineHeight: REVIEW_PLAIN_LAYOUT.bodyLineHeight },
  line: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: theme.spacing[2] },
  shrink: { flexShrink: 1 },
  title: { fontSize: REVIEW_PLAIN_LAYOUT.titleFontSize, lineHeight: theme.type.h2.lineHeight },
  headline: { marginTop: REVIEW_PLAIN_LAYOUT.headlineMarginTop, marginBottom: theme.spacing[1] },
  section: { marginTop: theme.spacing[3] },
  role: { marginTop: theme.spacing[1] },
  plain: { paddingVertical: REVIEW_PLAIN_LAYOUT.plainPaddingVertical },
}))

export default ReviewPlain
