import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { iosSystemFill } from '@/theme'
import { Button } from '@/shared/components'
import { REVIEW_COPY, UNDO_LABEL, REVIEW_FOOTER_LAYOUT } from '../../constants'
import type { ReviewFooterProps } from '../../types'

const ReviewFooter = ({ onUndo, onApply }: ReviewFooterProps) => (
  <View style={styles.footer}>
    <Button label={UNDO_LABEL} variant="secondary" onPress={onUndo} style={[styles.button, styles.undo]} />
    <Button label={REVIEW_COPY.apply} onPress={onApply} style={styles.button} />
  </View>
)

const styles = StyleSheet.create((theme) => ({
  footer: { flexDirection: 'row', gap: theme.spacing[2] },
  button: { flex: 1, minHeight: REVIEW_FOOTER_LAYOUT.buttonMinHeight, borderRadius: REVIEW_FOOTER_LAYOUT.buttonBorderRadius },
  undo: { backgroundColor: iosSystemFill[theme.mode] },
}))

export default ReviewFooter
