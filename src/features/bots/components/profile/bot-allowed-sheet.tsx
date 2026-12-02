import { useEffect } from 'react'
import { View } from 'react-native'
import { Button, Sheet, SheetScroll, Text } from '@/shared/components'
import { useSheetScrollMax } from '@/shared/hooks/use-sheet-scroll-max'
import { StyleSheet } from 'react-native-unistyles'
import { spacing } from '@/theme'
import { useBotProfile, useRevokeAllowedSite } from '../../api/hooks'
import type { BotAllowedSheetProps } from '../../types'
import { ALLOWED_BODY, REVOKE_LABEL, ALLOWED_ROW_MIN, BOT_ALLOWED_SHEET_LAYOUT } from '../../constants'
import { useBotErrorToast } from '../../hooks'
import { allowedLine, allowedTitle } from '../../utils'

const BotAllowedSheet = ({ address, onClose }: BotAllowedSheetProps) => {
  const profile = useBotProfile(address)
  const revoke = useRevokeAllowedSite({ onError: useBotErrorToast() })
  const bound = useSheetScrollMax()
  const sites = profile.data?.allowedSites ?? []
  const bot = profile.data?.bot
  const loaded = profile.data !== undefined
  useEffect(() => {
    if (loaded && sites.length === 0) onClose()
  }, [loaded, sites.length, onClose])
  return (
    <Sheet gap={spacing[2]} onLayout={bound.onSheetLayout}>
      <Text v="h3" accessibilityRole="header" style={styles.title}>
        {allowedTitle(sites.length)}
      </Text>
      <Text v="b2" color="t2">
        {ALLOWED_BODY}
      </Text>
      <SheetScroll style={styles.scroll(bound.maxHeight)} onLayout={bound.onScrollLayout}>
        {sites.map((site) => (
          <View key={site.id} style={styles.row}>
            <View style={styles.site}>
              <Text v="b1" weight="600" numberOfLines={1}>
                {site.host}
              </Text>
              <Text v="c1" color="t3">
                {allowedLine(site.allowedAt, site.kind)}
              </Text>
            </View>
            <Button
              label={REVOKE_LABEL}
              variant="secondary"
              size="sm"
              onPress={() => {
                if (bot) void revoke(bot, site.host).catch(() => undefined)
              }}
            />
          </View>
        ))}
      </SheetScroll>
    </Sheet>
  )
}

const styles = StyleSheet.create((theme) => ({
  title: { paddingTop: theme.spacing[1] },
  scroll: (maxHeight: number | undefined) => ({ marginTop: theme.spacing[2], maxHeight }),
  row: { minHeight: ALLOWED_ROW_MIN, flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], borderTopWidth: 1, borderTopColor: theme.colors.line },
  site: { flex: 1, gap: BOT_ALLOWED_SHEET_LAYOUT.siteGap },
}))

export default BotAllowedSheet
