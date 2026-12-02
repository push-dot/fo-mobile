import { Platform, Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { hitSlopTo } from '@/theme'
import { Glass, Icon } from '@/shared/components'
import { COMPOSER_GEOMETRY, COMPOSER_TOOL_LAYOUT } from '../../constants'
import type { ComposerToolProps } from '../../types'

const ComposerTool = ({ icon, label, onPress }: ComposerToolProps) => (
  <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} hitSlop={hitSlopTo(COMPOSER_GEOMETRY.row, COMPOSER_GEOMETRY.row)} style={styles.round}>
    {Platform.OS === 'ios' ? (
      <Glass interactive style={styles.disc}>
        <Icon name={icon} size={COMPOSER_TOOL_LAYOUT.iconSize} />
      </Glass>
    ) : (
      <View style={[styles.disc, styles.discFill]}>
        <Icon name={icon} size={COMPOSER_TOOL_LAYOUT.iconSize} />
      </View>
    )}
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  round: { width: COMPOSER_GEOMETRY.row, height: COMPOSER_GEOMETRY.row, borderRadius: theme.radius.pill, alignItems: 'center', justifyContent: 'center' },
  disc: { width: COMPOSER_GEOMETRY.disc, height: COMPOSER_GEOMETRY.disc, borderRadius: COMPOSER_GEOMETRY.disc / 2, alignItems: 'center', justifyContent: 'center' },
  discFill: { backgroundColor: theme.colors.fill2 },
}))

export default ComposerTool
