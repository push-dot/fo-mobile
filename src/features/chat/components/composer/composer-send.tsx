import { ActivityIndicator, Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { hitSlopTo, onAccent } from '@/theme'
import { Icon } from '@/shared/components'
import { COMPOSER_COPY, COMPOSER_GEOMETRY, COMPOSER_SEND_LAYOUT } from '../../constants'
import type { ComposerSendProps } from '../../types'

const ComposerSend = ({ canSend, sending, onPress }: ComposerSendProps) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={COMPOSER_COPY.send}
    accessibilityState={{ disabled: !canSend }}
    disabled={!canSend}
    onPress={onPress}
    hitSlop={hitSlopTo(COMPOSER_GEOMETRY.row, COMPOSER_GEOMETRY.row)}
    style={styles.round}
  >
    <View style={[styles.disc, canSend || sending ? styles.discOn : styles.discFill]}>
      {sending ? <ActivityIndicator color={onAccent} /> : <Icon name="up" size={COMPOSER_SEND_LAYOUT.upIconSize} color={canSend ? onAccent : 't4'} />}
    </View>
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  round: { width: COMPOSER_GEOMETRY.row, height: COMPOSER_GEOMETRY.row, borderRadius: theme.radius.pill, alignItems: 'center', justifyContent: 'center' },
  disc: { width: COMPOSER_GEOMETRY.disc, height: COMPOSER_GEOMETRY.disc, borderRadius: COMPOSER_GEOMETRY.disc / 2, alignItems: 'center', justifyContent: 'center' },
  discFill: { backgroundColor: theme.colors.fill2 },
  discOn: { backgroundColor: theme.colors.ac },
}))

export default ComposerSend
