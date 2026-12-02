import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { REVIEW_COPY, REVIEW_CHANGED_LAYOUT } from '../../constants'
import { changedLabel, isAdded } from '../../utils/review-rows'
import ReviewParts from './review-parts'
import type { ReviewChangedProps } from '../../types'

const ReviewChanged = ({ row, pull }: ReviewChangedProps) => {
  const added = isAdded(row)
  return (
    <View accessible accessibilityLabel={changedLabel(row)} style={[styles.changed, pull && styles.pull, added && styles.added]}>
      {added ? <View style={styles.bar} /> : null}
      <Text v="b2" color={added ? 'acText' : 'red'} weight="700" style={styles.sign} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {added ? REVIEW_COPY.plus : REVIEW_COPY.minus}
      </Text>
      <View style={styles.line}>
        <View style={styles.shrink}>
          <ReviewParts row={row} strike={!added} />
        </View>
        {row.date ? (
          <Text v="c2" color="t3" style={!added ? styles.strike : undefined}>
            {row.date}
          </Text>
        ) : null}
      </View>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  changed: {
    marginHorizontal: -theme.spacing[2],
    marginTop: 0,
    paddingVertical: REVIEW_CHANGED_LAYOUT.changedPaddingVertical,
    paddingLeft: theme.spacing[6],
    paddingRight: theme.spacing[2],
    borderRadius: theme.radius.xs,
    overflow: 'hidden',
    backgroundColor: theme.colors.redSoft,
  },
  pull: { marginTop: REVIEW_CHANGED_LAYOUT.pullMarginTop },
  added: { backgroundColor: theme.colors.acSoft },
  bar: { position: 'absolute', left: 0, top: 0, bottom: 0, width: REVIEW_CHANGED_LAYOUT.barWidth, backgroundColor: theme.colors.ac },
  sign: { fontSize: REVIEW_CHANGED_LAYOUT.signFontSize, lineHeight: REVIEW_CHANGED_LAYOUT.signLineHeight, position: 'absolute', left: REVIEW_CHANGED_LAYOUT.signLeft, top: REVIEW_CHANGED_LAYOUT.signTop },
  line: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: theme.spacing[2] },
  shrink: { flexShrink: 1 },
  strike: { textDecorationLine: 'line-through', textDecorationColor: theme.colors.red },
}))

export default ReviewChanged
