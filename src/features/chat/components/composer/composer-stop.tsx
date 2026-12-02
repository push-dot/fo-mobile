import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { hitSlopTo } from '@/theme'
import { COMPOSER_COPY, COMPOSER_GEOMETRY, COMPOSER_STOP_LAYOUT } from '../../constants'
import type { ComposerStopProps } from '../../types'

const ComposerStop = ({ onPress }: ComposerStopProps) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={COMPOSER_COPY.stop}
    onPress={onPress}
    hitSlop={hitSlopTo(COMPOSER_GEOMETRY.row, COMPOSER_GEOMETRY.row)}
    style={({ pressed }) => [styles.round, pressed && styles.pressed]}
  >
    <View style={styles.disc}>
      <View style={styles.stop} />
    </View>
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  round: { width: COMPOSER_GEOMETRY.row, height: COMPOSER_GEOMETRY.row, borderRadius: theme.radius.pill, alignItems: 'center', justifyContent: 'center' },
  pressed: { transform: [{ scale: COMPOSER_STOP_LAYOUT.pressedScale }] },
  disc: { width: COMPOSER_GEOMETRY.disc, height: COMPOSER_GEOMETRY.disc, borderRadius: COMPOSER_GEOMETRY.disc / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.t1 },
  stop: { width: COMPOSER_STOP_LAYOUT.stopWidth, height: COMPOSER_STOP_LAYOUT.stopHeight, borderRadius: COMPOSER_STOP_LAYOUT.stopBorderRadius, backgroundColor: theme.colors.bg },
}))

export default ComposerStop
