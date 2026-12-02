import { View } from 'react-native'
import { Mascot, Text } from '@/shared/components'
import { StyleSheet } from 'react-native-unistyles'
import { PREVIEW_EMPTY, HOME_PREVIEW_WIDTH, BOT_HOME_PREVIEW_LAYOUT } from '../../constants'
import type { BotHomePreviewProps } from '../../types'

const BotHomePreview = ({ row }: BotHomePreviewProps) => {
  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <Mascot size={BOT_HOME_PREVIEW_LAYOUT.mascotSize} state={row.mascot} color={row.color} unread={row.unreadDot} motion={{ mode: 'animate' }} />
        <View style={styles.titles}>
          <Text v="h3" numberOfLines={BOT_HOME_PREVIEW_LAYOUT.textNumberOfLines}>
            {row.name}
          </Text>
          {row.time ? (
            <Text v="c1" color="t3">
              {row.time}
            </Text>
          ) : null}
        </View>
      </View>
      <Text v="b2" color={row.line ? 't2' : 't3'} numberOfLines={BOT_HOME_PREVIEW_LAYOUT.textNumberOfLines2}>
        {row.line || PREVIEW_EMPTY}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  card: { width: HOME_PREVIEW_WIDTH, padding: theme.spacing[5], gap: theme.spacing[4], backgroundColor: theme.colors.bg, borderRadius: theme.radius.xl },
  head: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3] },
  titles: { flex: 1, minWidth: 0, gap: BOT_HOME_PREVIEW_LAYOUT.titlesGap },
}))

export default BotHomePreview
