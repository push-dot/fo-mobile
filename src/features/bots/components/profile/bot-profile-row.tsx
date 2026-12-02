import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, SettingsRow, Switch, Text, XL_ROW_HEIGHT, XL_ROW_LABEL } from '@/shared/components'
import { mascotPalette } from '@/theme/mascot'
import { COLOR_A11Y, BOT_PROFILE_ROW_LAYOUT } from '../../constants'
import type { BotColor, BotProfileRowProps } from '../../types'

const BotProfileRow = ({ row, bot, hasPosting, xl, onOpen, onMute }: BotProfileRowProps) => {
  if (row.id === 'notify') {
    return <SettingsRow xl={xl} label={row.label} right={<Switch value={!bot.muted} label={row.label} onValueChange={(on) => onMute(!on)} />} />
  }
  if (row.id === 'color') {
    if (bot.kind !== 'company') return null
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={COLOR_A11Y} onPress={() => onOpen(row)}>
        <View style={[styles.colorRow, xl && styles.colorRowXl]}>
          <Text v="b1" allowFontScaling={xl ? false : undefined} style={[styles.colorLabel, xl ? styles.colorLabelXl : styles.colorLabelLine]}>
            {row.label}
          </Text>
          <View style={styles.colorTrail}>
            <View style={styles.colorDot(bot.color)} />
            <Icon name="chev" size={BOT_PROFILE_ROW_LAYOUT.chevIconSize} color="t3" />
          </View>
        </View>
      </Pressable>
    )
  }
  if (row.id === 'delete') return <SettingsRow xl={xl} label={row.label} danger onPress={() => onOpen(row)} right={<View />} />
  if (!('value' in row)) return null
  const dead = row.id === 'fit' && !hasPosting
  return <SettingsRow xl={xl} label={row.label} value={row.value} onPress={dead ? undefined : () => onOpen(row)} chevron={dead} />
}

const styles = StyleSheet.create((theme) => ({
  colorRow: { minHeight: BOT_PROFILE_ROW_LAYOUT.colorRowMinHeight, flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], paddingVertical: theme.spacing[2] },
  colorRowXl: { minHeight: XL_ROW_HEIGHT },
  colorLabel: { flex: 1 },
  colorLabelXl: { ...XL_ROW_LABEL },
  colorLabelLine: { lineHeight: theme.type.b2.lineHeight },
  colorTrail: { flexDirection: 'row', alignItems: 'center', gap: BOT_PROFILE_ROW_LAYOUT.colorTrailGap },
  colorDot: (color: BotColor) => ({ width: BOT_PROFILE_ROW_LAYOUT.colorDotWidth, height: BOT_PROFILE_ROW_LAYOUT.colorDotHeight, borderRadius: BOT_PROFILE_ROW_LAYOUT.colorDotBorderRadius, marginRight: theme.spacing[1], backgroundColor: mascotPalette(color, theme.mode).body }),
}))

export default BotProfileRow
