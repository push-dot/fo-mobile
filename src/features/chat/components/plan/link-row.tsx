import { Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { LINK_ROW_LAYOUT } from '../../constants'
import type { LinkRowProps } from '../../types'

const LinkRow = ({ label, onPress }: LinkRowProps) => (
  <Pressable accessibilityRole="button" onPress={onPress} style={styles.link}>
    <Text v="b2" weight="700" style={styles.flex}>
      {label}
    </Text>
    <Icon name="chev" size={LINK_ROW_LAYOUT.chevIconSize} color="t3" />
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  link: { minHeight: LINK_ROW_LAYOUT.linkMinHeight, marginTop: theme.spacing[3], marginHorizontal: theme.spacing[5], paddingHorizontal: theme.spacing[4], borderRadius: theme.radius.card, backgroundColor: theme.colors.bg2, flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3] },
  flex: { flex: 1 },
}))

export default LinkRow
