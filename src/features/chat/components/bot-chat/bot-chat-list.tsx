import { LegendList, type LegendListRef } from '@legendapp/list/react-native'
import { useEffect, useEffectEvent, useRef } from 'react'
import { View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { useKeyboardHeight } from '@/shared/hooks/use-keyboard-height'
import { useReduceMotion } from '@/shared/hooks/use-reduce-motion'
import { BOT_CHAT_LAYOUT } from '../../constants'
import { ChatBotColor, FindHighlight, useLoadOlder } from '../../hooks'
import type { BotChatListProps, ThreadRowRenderInfo } from '../../types'
import { followScroll } from '../../utils/follow-scroll'
import { threadBottomGap } from '../../utils/thread-inset'
import NewMessagesPill from '../header/new-messages-pill'
import ThreadCell from '../thread-cell'
import QueueFooter from './queue-footer'
import ThreadGap from './thread-gap'

const BotChatList = ({ id, color, thread, scroll, highlight, actions }: BotChatListProps) => {
  const { rows, lastId, queue, live, working } = thread
  const { headerHeight, unseen, atBottom, onAtBottom } = scroll
  const { onLocal, onReadOff } = actions
  const keyboard = useKeyboardHeight()
  const reduceMotion = useReduceMotion()
  const list = useRef<LegendListRef>(null)
  const loadOlder = useLoadOlder()
  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, layoutMeasurement, contentSize } = e.nativeEvent
    onAtBottom(contentOffset.y + layoutMeasurement.height >= contentSize.height - BOT_CHAT_LAYOUT.atBottom)
  }
  const onStartReached = () => {
    void loadOlder(id).catch(() => undefined)
  }
  const toBottom = () => void list.current?.scrollToEnd({ animated: !reduceMotion })
  const currentId = highlight.currentId
  const scrollToMatch = useEffectEvent((matchId: string) => {
    const at = rows.findIndex((i) => i.id === matchId)
    if (at >= 0) void list.current?.scrollToIndex({ index: at, viewPosition: BOT_CHAT_LAYOUT.matchPosition, animated: true })
  })
  useEffect(() => {
    if (currentId) scrollToMatch(currentId)
  }, [currentId])
  const renderItem = ({ item }: ThreadRowRenderInfo) => (
    <ThreadCell chatId={id} row={item} color={color} live={live} last={item.id === lastId} onLocal={onLocal} onReadOff={onReadOff} />
  )
  const maintainScrollAtEnd = { animated: followScroll(true, working, reduceMotion) === 'animated' }
  return (
    <View style={styles.flex}>
      <ChatBotColor.Provider value={color}>
        <FindHighlight.Provider value={highlight}>
          <LegendList
            ref={list}
            data={rows}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            extraData={`${working}|${lastId}|${live}|${color}`}
            getItemType={(item) => item.type}
            estimatedItemSize={BOT_CHAT_LAYOUT.itemSize}
            recycleItems={false}
            initialScrollAtEnd
            maintainScrollAtEnd={maintainScrollAtEnd}
            maintainVisibleContentPosition
            onStartReached={onStartReached}
            onStartReachedThreshold={BOT_CHAT_LAYOUT.startThreshold}
            onScroll={onScroll}
            scrollEventThrottle={BOT_CHAT_LAYOUT.scrollThrottle}
            keyboardDismissMode="interactive"
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.thread(threadBottomGap(keyboard))}
            ItemSeparatorComponent={ThreadGap}
            ListHeaderComponent={<View style={styles.height(headerHeight)} />}
            ListFooterComponent={<QueueFooter queue={queue} />}
          />
        </FindHighlight.Provider>
      </ChatBotColor.Provider>
      {unseen > 0 && followScroll(atBottom, working, reduceMotion) === 'fresh' ? <NewMessagesPill count={unseen} onPress={toBottom} /> : null}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  flex: { flex: 1 },
  height: (height: number) => ({ height }),
  thread: (paddingBottom: number) => ({ paddingHorizontal: theme.spacing[5], paddingTop: theme.spacing[4], paddingBottom }),
}))

export default BotChatList
