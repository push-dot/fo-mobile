import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { spacing } from '@/theme'
import { PAPER_HEAD_LINE, PAPER_SHEET } from '../constants'
import type { PaperHeadingProps } from '../types'

const PaperHeading = ({ title }: PaperHeadingProps) => (
  <Text v="c1" weight="800" style={styles.head}>
    {title}
  </Text>
)

const styles = StyleSheet.create(() => ({
  head: { color: PAPER_SHEET.acText, lineHeight: PAPER_HEAD_LINE, borderBottomWidth: 1, borderBottomColor: PAPER_SHEET.line, paddingBottom: spacing[1], marginTop: spacing[1] },
}))

export default PaperHeading
