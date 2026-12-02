import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { DELETE_ACTION, DELETE_CONFIRM, DETAIL_SUFFIX, SEND_LABEL, SEND_SLOP, MATERIAL_ITEM_LAYOUT } from '../constants'
import { useListSize } from '../hooks'
import type { MaterialItemProps } from '../types'
import { materialRow } from '../utils/material-row'

const MaterialItem = ({ material, now, onOpen, onSend, onDelete }: MaterialItemProps) => {
  const size = useListSize()
  styles.useVariants({ large: size.large })
  const row = materialRow(material, now)
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`${row.title}${DETAIL_SUFFIX}`}
        onPress={() => onOpen(material)}
        onLongPress={() => onDelete(material)}
        accessibilityActions={[{ name: DELETE_ACTION, label: DELETE_CONFIRM }]}
        onAccessibilityAction={(e) => e.nativeEvent.actionName === DELETE_ACTION && onDelete(material)}
        style={styles.text}
      >
        <Text v="b1" weight="600" numberOfLines={size.titleLines} style={styles.title}>
          {row.title}
        </Text>
        <Text v="c1" color="t3" numberOfLines={size.subLines}>
          {row.sub}
        </Text>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel={`${row.title} ${SEND_LABEL}`} onPress={() => onSend(material)} hitSlop={SEND_SLOP} style={({ pressed }) => [styles.send, pressed && styles.sendActive]}>
        <Text v="c1" weight="700">
          {SEND_LABEL}
        </Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: 'row',
    gap: theme.spacing[3],
    minHeight: MATERIAL_ITEM_LAYOUT.rowMinHeight,
    variants: {
      large: {
        true: { alignItems: 'flex-start', paddingVertical: theme.spacing[3], paddingLeft: theme.spacing[4], paddingRight: theme.spacing[4] },
        false: { alignItems: 'center', paddingVertical: MATERIAL_ITEM_LAYOUT.rowVariantsLargeFalsePaddingVertical, paddingLeft: theme.spacing[5], paddingRight: theme.spacing[4] },
      },
    },
  },
  text: { flex: 1, minWidth: 0, gap: MATERIAL_ITEM_LAYOUT.textGap },
  title: { lineHeight: theme.type.b2.lineHeight },
  send: {
    backgroundColor: theme.colors.fill,
    justifyContent: 'center',
    variants: {
      large: {
        true: { minHeight: MATERIAL_ITEM_LAYOUT.sendVariantsLargeTrueMinHeight, borderRadius: MATERIAL_ITEM_LAYOUT.sendVariantsLargeTrueBorderRadius, paddingHorizontal: theme.spacing[4], marginLeft: MATERIAL_ITEM_LAYOUT.sendVariantsLargeTrueMarginLeft },
        false: { minHeight: MATERIAL_ITEM_LAYOUT.sendVariantsLargeFalseMinHeight, borderRadius: theme.radius.chip, paddingHorizontal: MATERIAL_ITEM_LAYOUT.sendVariantsLargeFalsePaddingHorizontal },
      },
    },
  },
  sendActive: { backgroundColor: theme.colors.fill2 },
}))

export default MaterialItem
