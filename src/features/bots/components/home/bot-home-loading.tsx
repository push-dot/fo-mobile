import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Skeleton } from '@/shared/components'
import { HOME_LOADING_LABEL, HOME_LOADING_ROWS, BOT_HOME_LOADING_LAYOUT } from '../../constants'
import type { BotHomeLoadingProps } from '../../types'

const BotHomeLoading = ({ chrome, top }: BotHomeLoadingProps) => (
  <View accessible accessibilityLabel={HOME_LOADING_LABEL} style={styles.wrap(top)}>
    <View style={styles.hero}>
      <Skeleton width={chrome.hero} height={chrome.hero} radius={BOT_HOME_LOADING_LAYOUT.skeletonRadius} />
      <View style={styles.caption}>
        <Skeleton width={BOT_HOME_LOADING_LAYOUT.skeletonWidth} height={BOT_HOME_LOADING_LAYOUT.skeletonHeight} />
      </View>
    </View>
    {HOME_LOADING_ROWS.map(([name, line], key) => (
      <View key={key} style={styles.row}>
        <Skeleton width={BOT_HOME_LOADING_LAYOUT.skeletonWidth2} height={BOT_HOME_LOADING_LAYOUT.skeletonHeight2} radius={BOT_HOME_LOADING_LAYOUT.skeletonRadius2} />
        <View style={styles.lines}>
          <Skeleton width={name} height={BOT_HOME_LOADING_LAYOUT.skeletonHeight3} />
          {line ? <Skeleton width={line} height={BOT_HOME_LOADING_LAYOUT.skeletonHeight4} /> : null}
        </View>
      </View>
    ))}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  wrap: (top: number) => ({ paddingTop: top }),
  hero: { alignItems: 'center', gap: BOT_HOME_LOADING_LAYOUT.heroGap, paddingTop: BOT_HOME_LOADING_LAYOUT.heroPaddingTop, paddingBottom: BOT_HOME_LOADING_LAYOUT.heroPaddingBottom },
  row: { flexDirection: 'row', alignItems: 'center', gap: BOT_HOME_LOADING_LAYOUT.rowGap, paddingHorizontal: theme.spacing[5], paddingVertical: BOT_HOME_LOADING_LAYOUT.rowPaddingVertical, minHeight: BOT_HOME_LOADING_LAYOUT.rowMinHeight },
  lines: { flex: 1, gap: theme.spacing[2] },
  caption: { marginTop: BOT_HOME_LOADING_LAYOUT.captionMarginTop },
}))

export default BotHomeLoading
