import { useRef, useState } from 'react'
import { KeyboardAvoidingView, Platform, View, type TextInputInstance } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { useBot, useBotProfile } from '@/features/bots'
import { useKeyboardHeight } from '@/shared/hooks/use-keyboard-height'
import { BOT_CHAT_LAYOUT, BOT_CHAT_THREAD_LAYOUT } from '../../constants'
import {
  RowMotion,
  useChatAwaiting,
  useChatItems,
  useChatLeading,
  useChatLimit,
  useChatQueue,
  useChatRoutes,
  useChatWaiting,
  useFind,
  useFocusLater,
  useReadWhileOpen,
  useRunPhase,
  useSendMessage,
  useSettledLive,
  useStopRun,
  useSurfaceActions,
  useThreadRows,
  useUnseen,
} from '../../hooks'
import { useDraftStore } from '../../stores'
import { botColorOf } from '../../utils/bot-color'
import { composerPlaceholder } from '../../utils/bot-copy'
import { headerLightOf, turnFailed } from '../../utils/header-state'
import ComposerArea from '../composer-area'
import ConsentSheet from '../consent-sheet'
import CreditBanner from '../header/credit-banner'
import Onboarding from '../onboarding'
import BotChatAbove from './bot-chat-above'
import BotChatHeader from './bot-chat-header'
import BotChatList from './bot-chat-list'
import type { BotChatThreadProps } from '../../types'

const BotChatThread = ({ id, ready }: BotChatThreadProps) => {
  const leading = useChatLeading()
  const bot = useBot(id)
  const profile = useBotProfile(id)
  const items = useChatItems(id)
  const queue = useChatQueue(id)
  const waiting = useChatWaiting(id)
  const awaiting = useChatAwaiting(id)
  const phase = useRunPhase(id)
  const working = phase !== 'idle'
  const name = bot.data?.name
  const kind = bot.data?.kind
  const color = botColorOf(bot.data)
  const insets = useSafeAreaInsets()
  const keyboard = useKeyboardHeight()
  const input = useRef<TextInputInstance>(null)
  const chipKind = useDraftStore((s) => s.byBot[id]?.chipKind)
  const typing = useDraftStore((s) => !!s.byBot[id]?.text)
  const placeholder = composerPlaceholder(name, chipKind, Platform.OS === 'android' && phase === 'working')
  const empty = items.length === 0 && queue.length === 0
  const postingTitle = profile.data?.posting?.title
  const { rows, lastId } = useThreadRows({ id, items, empty, working, kind, name, postingTitle })
  const find = useFind(id)
  const limit = useChatLimit(items)
  const [headerH, setHeaderH] = useState(0)
  const [atBottom, setAtBottom] = useState(true)
  const live = useSettledLive()
  const unseen = useUnseen(items, atBottom)
  useReadWhileOpen(bot.data, atBottom)
  const light = headerLightOf({ creditsOut: limit.out, unseenBotMessages: unseen, failed: turnFailed(items), attention: !!waiting })
  const routes = useChatRoutes(id)
  const stop = useStopRun()
  const send = useSendMessage()
  const onLocal = useSurfaceActions(id, useFocusLater(() => input.current?.focus()))

  return (
    <View style={styles.flex}>
      <View onLayout={(e) => setHeaderH(e.nativeEvent.layout.height)} style={styles.header}>
        <BotChatHeader id={id} name={name} kind={kind} color={color} light={light} leading={leading} find={find} />
      </View>
      <KeyboardAvoidingView behavior="padding" style={styles.flex}>
        {empty && !ready ? (
          <View style={styles.flex} />
        ) : empty && kind && name ? (
          <RowMotion.Provider value={{ key: `${id}/onboarding`, live }}>
            <Onboarding kind={kind} name={name} postingTitle={postingTitle} top={headerH} />
          </RowMotion.Provider>
        ) : (
          <BotChatList
            id={id}
            color={color}
            thread={{ rows, lastId, queue, live, working }}
            scroll={{ headerHeight: headerH, unseen, atBottom, onAtBottom: setAtBottom }}
            highlight={find.highlight}
            actions={{ onLocal, onReadOff: routes.onReadOff }}
          />
        )}
        {limit.banner ? <CreditBanner banner={limit.banner} onAction={routes.onUsage} /> : null}
        <View style={styles.composer(keyboard ? null : insets.bottom + BOT_CHAT_LAYOUT.composerBottom)}>
          <ComposerArea
            botId={id}
            inputRef={input}
            placeholder={placeholder}
            working={phase === 'working'}
            disabled={!!limit.banner}
            onStop={() => stop(id)}
            onSend={(text, attachment) => send(id, text, attachment)}
            above={<BotChatAbove id={id} awaiting={awaiting} color={color} kind={kind} showQuickStarts={empty && !typing} />}
          />
        </View>
        <ConsentSheet kind={kind} />
      </KeyboardAvoidingView>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  flex: { flex: 1 },
  header: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: BOT_CHAT_THREAD_LAYOUT.headerZIndex },
  composer: (paddingBottom: number | null) => ({ paddingHorizontal: theme.spacing[3], paddingBottom: paddingBottom ?? theme.spacing[2] }),
}))

export default BotChatThread
