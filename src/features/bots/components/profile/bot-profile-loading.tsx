import { router } from 'expo-router'
import { Platform, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Skeleton, TopBar } from '@/shared/components'
import { PROFILE_LOADING_GROUPS, PROFILE_LOADING_LABEL, PROFILE_SKELETON_MASCOT_RADIUS, PROFILE_LOADING_MASCOT, BOT_PROFILE_LOADING_LAYOUT } from '../../constants'

const BotProfileLoading = () => (
  <View style={styles.screen}>
    <TopBar back={{ circle: true }} variant={Platform.OS === 'ios' ? 'tall' : 'default'} onBack={() => router.back()} />
    <View accessible accessibilityRole="progressbar" accessibilityLabel={PROFILE_LOADING_LABEL}>
      <View style={styles.head}>
        <View style={styles.skeletonMascot}>
          <Skeleton width={PROFILE_LOADING_MASCOT} height={PROFILE_LOADING_MASCOT} radius={PROFILE_SKELETON_MASCOT_RADIUS} />
        </View>
        <Skeleton width={BOT_PROFILE_LOADING_LAYOUT.skeletonWidth} height={BOT_PROFILE_LOADING_LAYOUT.skeletonHeight} />
        <View style={styles.skeletonSub}>
          <Skeleton width={BOT_PROFILE_LOADING_LAYOUT.skeletonWidth2} height={BOT_PROFILE_LOADING_LAYOUT.skeletonHeight2} />
        </View>
      </View>
      {PROFILE_LOADING_GROUPS.map((widths, group) => (
        <View key={group} style={[styles.skeletonGroup, group > 0 && styles.groupGap]}>
          {widths.map((width, row) => (
            <View key={row} style={[styles.skeletonRow, row > 0 && styles.skeletonRowDivided]}>
              <Skeleton width={width} height={BOT_PROFILE_LOADING_LAYOUT.skeletonHeight2} />
            </View>
          ))}
        </View>
      ))}
    </View>
  </View>
)

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  head: { alignItems: 'center', gap: theme.spacing[1], paddingTop: theme.spacing[1], paddingHorizontal: BOT_PROFILE_LOADING_LAYOUT.headPaddingHorizontal, paddingBottom: theme.spacing[5] },
  skeletonMascot: { marginBottom: BOT_PROFILE_LOADING_LAYOUT.skeletonMascotMarginBottom },
  skeletonSub: { marginTop: BOT_PROFILE_LOADING_LAYOUT.skeletonSubMarginTop },
  skeletonGroup: { marginHorizontal: theme.spacing[5], marginTop: 0, borderRadius: theme.radius.card, backgroundColor: theme.colors.bg2, paddingHorizontal: theme.spacing[4] },
  skeletonRow: { minHeight: BOT_PROFILE_LOADING_LAYOUT.skeletonRowMinHeight, justifyContent: 'center', borderTopWidth: 0, borderTopColor: theme.colors.line },
  skeletonRowDivided: { borderTopWidth: 1 },
  groupGap: { marginTop: theme.spacing[3] },
}))

export default BotProfileLoading
