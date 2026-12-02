import { ScrollView } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { GlassPressable, Icon3D, Text } from '@/shared/components'
import { QUICK_START_ROW_LABEL, quickStartMarginBottom, quickStartShadowRoom, QUICK_START_ROW_LAYOUT } from '../constants'
import type { QuickStartRowProps } from '../types'
import { quickStartsFor } from '../utils/quick-start-chips'

const QuickStartRow = ({ kind, onChip }: QuickStartRowProps) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      accessibilityLabel={QUICK_START_ROW_LABEL}
      style={styles.row}
      contentContainerStyle={styles.content}
    >
      {quickStartsFor(kind).map((item) => (
        <GlassPressable
          key={item.label}
          accessibilityRole="button"
          onPress={() => onChip(item.key)}
          fill="bg2"
          style={styles.chip}
          contentStyle={styles.chipContent}
        >
          <Icon3D name={item.icon} size={QUICK_START_ROW_LAYOUT.icon3DSize} />
          <Text v="b2" weight="600" numberOfLines={1}>
            {item.label}
          </Text>
        </GlassPressable>
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: { flexGrow: 0, marginHorizontal: -theme.spacing[3], marginBottom: quickStartMarginBottom },
  content: { gap: theme.spacing[2], paddingHorizontal: theme.spacing[4], paddingVertical: quickStartShadowRoom },
  chip: { height: QUICK_START_ROW_LAYOUT.chipHeight, borderRadius: theme.radius.pill },
  chipContent: { paddingLeft: theme.spacing[3], paddingRight: theme.spacing[5], gap: theme.spacing[2] },
}))

export default QuickStartRow
