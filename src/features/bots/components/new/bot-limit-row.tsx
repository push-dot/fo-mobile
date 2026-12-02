import { Platform, Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Mascot, Text } from '@/shared/components'
import { MASCOT_PALETTES } from '@/theme/constants'
import { useBotProfile } from '../../api/hooks'
import { DELETE_LABEL, LIMIT_ROW_TILE, LIMIT_ROW_ANDROID_TILE_RADIUS, BOT_LIMIT_ROW_LAYOUT } from '../../constants'
import type { CompanyBot, BotLimitRowProps } from '../../types'
import { limitRowMeta, rowTime } from '../../utils'

const BotLimitRow = ({ bot, now, onDelete }: BotLimitRowProps) => {
  const title = useBotProfile(bot.id).data?.posting?.title
  return (
    <View style={styles.row}>
      {Platform.OS === 'android' ? <View style={styles.tile(bot.color)} /> : <Mascot size={LIMIT_ROW_TILE} color={bot.color} motion={{ mode: 'still' }} />}
      <View style={styles.body}>
        <Text v="b1" weight="600" numberOfLines={1}>
          {bot.name}
        </Text>
        <Text v="c1" color="t3" numberOfLines={1}>
          {limitRowMeta(title, rowTime(bot.lastActivityAt, now))}
        </Text>
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel={`${bot.name} ${DELETE_LABEL}`} onPress={() => onDelete(bot)} style={styles.delete}>
        <Text v="b2" weight="600" color="red">
          {DELETE_LABEL}
        </Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: BOT_LIMIT_ROW_LAYOUT.rowGap, paddingVertical: theme.spacing[3] },
  tile: (color: CompanyBot['color']) => ({ width: LIMIT_ROW_TILE, height: LIMIT_ROW_TILE, borderRadius: LIMIT_ROW_ANDROID_TILE_RADIUS, backgroundColor: MASCOT_PALETTES[color].body }),
  body: { flex: 1, minWidth: 0 },
  delete: { height: BOT_LIMIT_ROW_LAYOUT.deleteHeight, paddingHorizontal: BOT_LIMIT_ROW_LAYOUT.deletePaddingHorizontal, alignItems: 'center', justifyContent: 'center', borderRadius: theme.platform.buttonSmRadius, backgroundColor: theme.colors.fill },
}))

export default BotLimitRow
