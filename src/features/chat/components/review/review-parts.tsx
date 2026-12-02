import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { partColor } from '../../utils/review-rows'
import type { ReviewPartsProps } from '../../types'
import { REVIEW_PARTS_LAYOUT } from '../../constants'

const ReviewParts = ({ row, strike }: ReviewPartsProps) => (
  <Text v="b2" color={partColor(row)} style={[styles.body, strike && styles.strike]}>
    {row.parts.map((p, i) => (
      <Text key={i} v="b2" color={partColor(row, p.strong)} weight={p.strong ? '700' : '400'} style={styles.body}>
        {p.text}
      </Text>
    ))}
  </Text>
)

const styles = StyleSheet.create((theme) => ({
  body: { fontSize: REVIEW_PARTS_LAYOUT.bodyFontSize, lineHeight: REVIEW_PARTS_LAYOUT.bodyLineHeight },
  strike: { textDecorationLine: 'line-through', textDecorationColor: theme.colors.red },
}))

export default ReviewParts
