import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Mascot, Text } from '@/shared/components'
import { useXlChrome } from '@/shared/hooks/use-xl-chrome'
import { largeType } from '@/theme'
import { STATUS_MASCOT_SIZE, STATUS_TONE_COLOR, STATUS_LINE_ROW_LAYOUT } from '../constants'
import type { StatusLineRowProps } from '../types'

const StatusLineRow = ({ view, color }: StatusLineRowProps) => {
  const { xl } = useXlChrome()
  const big = xl ? largeType : null
  return (
    <View accessible accessibilityLiveRegion="polite" accessibilityLabel={view.accessibilityLabel} style={styles.row}>
      <Mascot size={xl ? STATUS_MASCOT_SIZE.xl : STATUS_MASCOT_SIZE.base} state={view.mascot} color={color} motion={{ mode: view.still ? 'still' : 'animate' }} />
      <View style={[styles.body, xl && styles.bodyWrap]}>
        {view.text ? (
          <Text v="b2" weight="600" color={STATUS_TONE_COLOR[view.tone]} numberOfLines={xl ? undefined : 1} allowFontScaling={!xl} style={[styles.text, big?.b2]}>
            {view.text}
          </Text>
        ) : null}
        {view.tail ? (
          <Text v="c1" color="t3" allowFontScaling={!xl} style={[styles.tail, big?.c1]}>
            {view.tail}
          </Text>
        ) : null}
      </View>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: STATUS_LINE_ROW_LAYOUT.rowGap, minHeight: STATUS_LINE_ROW_LAYOUT.rowMinHeight, alignSelf: 'stretch' },
  body: { flex: 1, minWidth: 0, flexDirection: 'row', flexWrap: 'nowrap', alignItems: 'baseline', columnGap: theme.spacing[2] },
  bodyWrap: { flexWrap: 'wrap' },
  text: { flexShrink: 1 },
  tail: { fontVariant: ['tabular-nums'] },
}))

export default StatusLineRow
