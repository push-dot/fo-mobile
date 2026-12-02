import { Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Mascot, Text } from '@/shared/components'
import type { BotPickRowProps } from '../types'
import { BOT_PICK_ROW_LAYOUT } from '../constants'

const BotPickRow = ({ bot, onPress }: BotPickRowProps) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={bot.name}
    onPress={onPress}
    style={styles.row}
  >
    <Mascot size={BOT_PICK_ROW_LAYOUT.mascotSize} state="idle" color={bot.kind === 'push' ? 'push' : bot.color} />
    <Text v="b1" weight="700" numberOfLines={1} style={styles.name}>
      {bot.name}
    </Text>
    <Icon name="chev" size={BOT_PICK_ROW_LAYOUT.chevIconSize} color="t3" />
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], paddingVertical: BOT_PICK_ROW_LAYOUT.rowPaddingVertical, paddingHorizontal: theme.spacing[2], borderRadius: theme.radius.md },
  name: { flex: 1, minWidth: 0 },
}))

export default BotPickRow
