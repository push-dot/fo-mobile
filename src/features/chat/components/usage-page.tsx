import { Animated, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, SettingsGroup, Text } from '@/shared/components'
import { useGrow } from '@/shared/hooks/use-grow'
import { PLAN_COPY, USAGE_BY_BOT_TITLE, USAGE_GROW_MS, USAGE_TITLE, USAGE_PAGE_LAYOUT, PERCENT_MAX } from '../constants'
import { usagePercent } from '../utils/account-menus'
import { monthDayText, percentText, refillText, usagePlanText } from '../utils/copy'
import { usePaidAction } from '../hooks'
import BackButton from './back-button'
import GroupTitle from './group-title'
import Note from './note'
import PageModal from './page-modal'

const UsagePage = () => {
  const { account, purchase, pay } = usePaidAction()
  const percent = usagePercent(account?.credits)
  const refill = monthDayText(account?.creditsRefillAt)
  const bots = account?.usageByBot ?? []
  const grow = useGrow(USAGE_GROW_MS)
  const fillWidth = { width: grow.interpolate({ inputRange: [0, 1], outputRange: ['0%', percentText(percent ?? 0)] }) }
  const buy = pay(purchase.buyCredits)
  return (
    <PageModal title={USAGE_TITLE} tight left={<BackButton />}>
      {percent == null ? null : (
        <>
          <View style={styles.card}>
            <View style={styles.head}>
              <Text v="h1" style={styles.percent}>
                {percentText(percent)}
              </Text>
              <Text v="c1" color="t3">
                {usagePlanText(account?.plan)}
              </Text>
            </View>
            <View accessibilityRole="progressbar" accessibilityLabel={USAGE_TITLE} accessibilityValue={{ min: 0, max: PERCENT_MAX, now: percent }} style={styles.track}>
              <Animated.View style={[styles.fill, fillWidth]} />
            </View>
          </View>
          {bots.length ? (
            <>
              <GroupTitle>{USAGE_BY_BOT_TITLE}</GroupTitle>
              <View style={styles.group}>
                <SettingsGroup>
                  {bots.map((b, i) => (
                    <View key={i} style={styles.row}>
                      <Text v="b1" style={styles.name}>
                        {b.name}
                      </Text>
                      <Text v="b2" color="t2" style={styles.nums}>
                        {percentText(b.percent)}
                      </Text>
                    </View>
                  ))}
                </SettingsGroup>
              </View>
            </>
          ) : null}
          {refill ? <Note>{refillText(refill)}</Note> : null}
          <View style={styles.action}>
            <Button label={PLAN_COPY.buyCredits} variant="secondary" onPress={buy} disabled={purchase.pending} />
          </View>
        </>
      )}
    </PageModal>
  )
}

const styles = StyleSheet.create((theme) => ({
  card: { marginTop: theme.spacing[4], marginHorizontal: theme.spacing[5], paddingHorizontal: theme.spacing[4], paddingVertical: USAGE_PAGE_LAYOUT.cardPaddingVertical, gap: USAGE_PAGE_LAYOUT.cardGap, borderRadius: theme.radius.card, backgroundColor: theme.colors.bg2 },
  head: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  percent: { fontSize: USAGE_PAGE_LAYOUT.percentFontSize, lineHeight: USAGE_PAGE_LAYOUT.percentLineHeight, fontVariant: ['tabular-nums'] },
  track: { height: USAGE_PAGE_LAYOUT.trackHeight, borderRadius: USAGE_PAGE_LAYOUT.trackBorderRadius, backgroundColor: theme.colors.fill2, overflow: 'hidden' },
  fill: { height: USAGE_PAGE_LAYOUT.fillHeight, borderRadius: USAGE_PAGE_LAYOUT.fillBorderRadius, backgroundColor: theme.colors.ac },
  group: { paddingHorizontal: theme.spacing[5] },
  row: { minHeight: USAGE_PAGE_LAYOUT.rowMinHeight, flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3] },
  name: { flex: 1 },
  nums: { fontVariant: ['tabular-nums'] },
  action: { paddingHorizontal: theme.spacing[5], paddingTop: theme.spacing[4] },
}))

export default UsagePage
