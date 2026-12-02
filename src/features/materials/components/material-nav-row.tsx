import { Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { useListSize } from '../hooks'
import type { MaterialNavRowProps } from '../types'
import { MATERIAL_NAV_ROW_LAYOUT } from '../constants'

const MaterialNavRow = ({ label, onPress }: MaterialNavRowProps) => {
  const { large } = useListSize()
  styles.useVariants({ large })
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={styles.navRow}>
      <Text v="b1" weight="600" style={styles.navLabel}>
        {label}
      </Text>
      <Icon name="chev" size={MATERIAL_NAV_ROW_LAYOUT.chevIconSize} color="t3" />
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  navRow: {
    flexDirection: 'row',
    gap: theme.spacing[3],
    minHeight: MATERIAL_NAV_ROW_LAYOUT.navRowMinHeight,
    variants: {
      large: {
        true: { alignItems: 'flex-start', paddingVertical: theme.spacing[3], paddingLeft: theme.spacing[4], paddingRight: theme.spacing[4] },
        false: { alignItems: 'center', paddingVertical: MATERIAL_NAV_ROW_LAYOUT.navRowVariantsLargeFalsePaddingVertical, paddingLeft: theme.spacing[5], paddingRight: theme.spacing[4] },
      },
    },
  },
  navLabel: { flex: 1, lineHeight: theme.type.b2.lineHeight },
}))

export default MaterialNavRow
