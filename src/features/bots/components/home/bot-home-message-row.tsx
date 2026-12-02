import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Highlight, Mascot, Text } from '@/shared/components'
import type { HomeChrome, BotHomeMessageRowProps } from '../../types'
import { BOT_HOME_MESSAGE_ROW_LAYOUT } from '../../constants'

const BotHomeMessageRow = ({ message, when, label, done, chrome, query, onOpen }: BotHomeMessageRowProps) => (
  <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={() => onOpen(message.bot.id, message.messageId)}>
    <View style={styles.hit(chrome)}>
      <View style={styles.mascot(chrome.mascotTop)}>
        <Mascot size={chrome.rowMascot} state={done ? 'done' : 'idle'} color={message.bot.color ?? 'push'} motion={{ mode: done ? 'animate' : 'still' }} />
      </View>
      <View style={styles.body}>
        <View style={styles.top(chrome)}>
          <Text allowFontScaling={chrome.noScale} weight="700" numberOfLines={chrome.nameLines} style={styles.name(chrome)}>
            <Highlight text={message.bot.name} q={query} />
          </Text>
          <Text allowFontScaling={chrome.noScale} color="t3" style={styles.time(chrome)}>
            {when}
          </Text>
        </View>
        <Text allowFontScaling={chrome.noScale} color="t3" numberOfLines={chrome.msgLines} style={styles.line(chrome)}>
          <Highlight text={message.snippet} q={query} />
        </Text>
      </View>
    </View>
  </Pressable>
)

const styles = StyleSheet.create(() => ({
  hit: (c: HomeChrome) => ({ flexDirection: 'row', alignItems: c.rowAlign, gap: c.rowGap, paddingVertical: c.rowPadV, paddingHorizontal: c.rowPadH, minHeight: BOT_HOME_MESSAGE_ROW_LAYOUT.hitMinHeight }),
  mascot: (marginTop: number) => ({ marginTop }),
  body: { flex: 1, minWidth: 0, gap: BOT_HOME_MESSAGE_ROW_LAYOUT.bodyGap },
  top: (c: HomeChrome) => ({ flexDirection: 'row', alignItems: c.rowAlign, gap: c.nameGap }),
  name: (c: HomeChrome) => ({ flex: 1, fontSize: c.nameSize, lineHeight: c.nameLine }),
  time: (c: HomeChrome) => ({ fontSize: c.timeSize, lineHeight: c.timeLine }),
  line: (c: HomeChrome) => ({ fontSize: c.msgSize, lineHeight: c.msgLine }),
}))

export default BotHomeMessageRow
