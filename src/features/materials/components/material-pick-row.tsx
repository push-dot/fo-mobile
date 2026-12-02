import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { PICK_LABEL, PICKED_LABEL, MATERIAL_PICK_ROW_LAYOUT } from '../constants'
import { useListSize } from '../hooks'
import type { MaterialPickRowProps } from '../types'

const MaterialPickRow = ({ title, sub, picked, onToggle }: MaterialPickRowProps) => {
  const size = useListSize()
  styles.useVariants({ large: size.large })
  return (
    <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: picked }} onPress={onToggle} style={styles.row}>
      <View style={styles.text}>
        <Text v="b1" weight="600" numberOfLines={size.titleLines} style={styles.title}>
          {title}
        </Text>
        <Text v="c1" color="t3" numberOfLines={size.subLines}>
          {sub}
        </Text>
      </View>
      <View style={[styles.send, picked && styles.sendActive]}>
        <Text v="c1" weight="700" color={picked ? 'ac' : 't1'}>
          {picked ? PICKED_LABEL : PICK_LABEL}
        </Text>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: 'row',
    gap: theme.spacing[3],
    minHeight: MATERIAL_PICK_ROW_LAYOUT.rowMinHeight,
    variants: {
      large: {
        true: { alignItems: 'flex-start', paddingVertical: theme.spacing[3], paddingLeft: theme.spacing[4], paddingRight: theme.spacing[4] },
        false: { alignItems: 'center', paddingVertical: MATERIAL_PICK_ROW_LAYOUT.rowVariantsLargeFalsePaddingVertical, paddingLeft: theme.spacing[5], paddingRight: theme.spacing[4] },
      },
    },
  },
  text: { flex: 1, minWidth: 0, gap: MATERIAL_PICK_ROW_LAYOUT.textGap },
  title: { lineHeight: theme.type.b2.lineHeight },
  send: {
    backgroundColor: theme.colors.fill,
    justifyContent: 'center',
    variants: {
      large: {
        true: { minHeight: MATERIAL_PICK_ROW_LAYOUT.sendVariantsLargeTrueMinHeight, borderRadius: MATERIAL_PICK_ROW_LAYOUT.sendVariantsLargeTrueBorderRadius, paddingHorizontal: theme.spacing[4], marginLeft: MATERIAL_PICK_ROW_LAYOUT.sendVariantsLargeTrueMarginLeft },
        false: { minHeight: MATERIAL_PICK_ROW_LAYOUT.sendVariantsLargeFalseMinHeight, borderRadius: theme.radius.chip, paddingHorizontal: MATERIAL_PICK_ROW_LAYOUT.sendVariantsLargeFalsePaddingHorizontal },
      },
    },
  },
  sendActive: { backgroundColor: theme.colors.fill2 },
}))

export default MaterialPickRow
