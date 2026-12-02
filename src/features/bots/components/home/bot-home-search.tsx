import { LegendList, type LegendListRenderItemProps } from '@legendapp/list/react-native'
import { StyleSheet } from 'react-native-unistyles'
import { EmptyArea, Text } from '@/shared/components'
import { LIST_BOTTOM, SEARCH_EMPTY, SEARCH_HINT, SEARCH_MESSAGE_GAP, SEARCH_ROW_ESTIMATE } from '../../constants'
import type { HomeSearchItem, BotHomeSearchProps } from '../../types'
import { botRow, botShowsDone, homeSearchItems, messageHitA11y, rowTime } from '../../utils'
import BotHomeMessageRow from './bot-home-message-row'
import BotHomeRow from './bot-home-row'
import BotHomeSectionTitle from './bot-home-section-title'

const NO_ACTIONS: never[] = []

const BotHomeSearch = ({ query, hint, data, pending, local, now, chrome, top, bottom, bots, onOpenBot, onOpenMessage }: BotHomeSearchProps) => {
  const trimmed = query.trim()
  const empty = !hint && !pending && !!data && data.bots.length === 0 && data.messages.length === 0
  const centred = hint || empty
  const renderItem = ({ item }: LegendListRenderItemProps<HomeSearchItem>) => {
    if (item.kind === 'title') return <BotHomeSectionTitle text={item.text} gap={item.gap} chrome={chrome} />
    if (item.kind === 'bot') {
      return (
        <BotHomeRow
          row={botRow(item.bot, local[item.bot.id], now, item.line)}
          chrome={chrome}
          index={0}
          held={false}
          query={trimmed}
          actions={NO_ACTIONS}
          onPress={() => onOpenBot(item.bot)}
        />
      )
    }
    const { message } = item
    const when = rowTime(message.at, now)
    return (
      <BotHomeMessageRow
        key={item.key}
        message={message}
        when={when}
        label={messageHitA11y(message.bot.name, message.snippet, when)}
        done={botShowsDone(bots, local, message.bot.id, now)}
        chrome={chrome}
        query={trimmed}
        onOpen={onOpenMessage}
      />
    )
  }
  return (
    <LegendList
      data={homeSearchItems(data, hint)}
      keyExtractor={(item) => item.key}
      getItemType={(item) => item.kind}
      renderItem={renderItem}
      recycleItems
      estimatedItemSize={SEARCH_ROW_ESTIMATE}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.pad(top, centred ? bottom : Math.max(LIST_BOTTOM, bottom + SEARCH_MESSAGE_GAP), centred)}
      ListEmptyComponent={
        centred ? (
          <EmptyArea>
            <Text allowFontScaling={chrome.noScale} color="t3" style={styles.center}>
              {hint ? SEARCH_HINT : SEARCH_EMPTY}
            </Text>
          </EmptyArea>
        ) : null
      }
    />
  )
}

const styles = StyleSheet.create((theme) => ({
  pad: (paddingTop: number, paddingBottom: number, grow: boolean) => ({ paddingTop, paddingBottom, flexGrow: grow ? 1 : 0 }),
  center: { textAlign: 'center', fontSize: theme.type.b2.fontSize, lineHeight: theme.type.b2.lineHeight, paddingHorizontal: theme.spacing[6] },
}))

export default BotHomeSearch
