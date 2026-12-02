import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { ContextMenu, Highlight, Mascot, Text } from '@/shared/components'
import type { HomeChrome, BotHomeRowProps } from '../../types'
import { rowMotion } from '../../utils'
import BotHomePreview from './bot-home-preview'
import { BOT_HOME_ROW_LAYOUT } from '../../constants'

const BotHomeRow = ({ row, chrome, index, held, query, actions, onPress }: BotHomeRowProps) => {
  const q = query ?? ''
  const content = (
    <View accessible={false} importantForAccessibility="no-hide-descendants" style={styles.box(chrome)}>
      <View style={styles.mascot(chrome.mascotTop)}>
        <Mascot key={row.id} size={chrome.rowMascot} state={row.mascot} color={row.color} unread={row.unreadDot} motion={rowMotion(index, held)} />
      </View>
      <View style={styles.body}>
        <View style={styles.top(chrome)}>
          <Text allowFontScaling={chrome.noScale} weight="700" numberOfLines={chrome.nameLines} style={styles.name(chrome)}>
            <Highlight text={row.name} q={q} />
          </Text>
          <Text allowFontScaling={chrome.noScale} color="t3" style={styles.time(chrome)}>
            {row.time}
          </Text>
        </View>
        {row.line ? (
          <Text allowFontScaling={chrome.noScale} color="t3" numberOfLines={chrome.msgLines} style={styles.line(chrome)}>
            <Highlight text={row.line} q={q} />
          </Text>
        ) : null}
      </View>
    </View>
  )
  if (actions.length === 0) {
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={row.accessibilityLabel} onPress={onPress}>
        {content}
      </Pressable>
    )
  }
  return (
    <ContextMenu key={row.id} actions={actions} accessibilityLabel={row.accessibilityLabel} onPress={onPress} preview={<BotHomePreview row={row} />}>
      {content}
    </ContextMenu>
  )
}

const styles = StyleSheet.create(() => ({
  box: (c: HomeChrome) => ({ flexDirection: 'row', alignItems: c.rowAlign, gap: c.rowGap, paddingVertical: c.rowPadV, paddingHorizontal: c.rowPadH, minHeight: BOT_HOME_ROW_LAYOUT.boxMinHeight }),
  mascot: (marginTop: number) => ({ marginTop }),
  body: { flex: 1, minWidth: 0, gap: BOT_HOME_ROW_LAYOUT.bodyGap },
  top: (c: HomeChrome) => ({ flexDirection: 'row', alignItems: c.rowAlign, gap: c.nameGap }),
  name: (c: HomeChrome) => ({ flex: 1, fontSize: c.nameSize, lineHeight: c.nameLine }),
  time: (c: HomeChrome) => ({ fontSize: c.timeSize, lineHeight: c.timeLine }),
  line: (c: HomeChrome) => ({ fontSize: c.msgSize, lineHeight: c.msgLine }),
}))

export default BotHomeRow
