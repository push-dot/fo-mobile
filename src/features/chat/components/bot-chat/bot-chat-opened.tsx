import { useNavigation } from 'expo-router'
import { useEffect, useState } from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { useBot, type BotId } from '@/features/bots'
import { TRANSITION_END_EVENT } from '../../constants'
import { useChatLeading, useOpenChat } from '../../hooks'
import { botColorOf } from '../../utils/bot-color'
import HeaderPill from '../header-pill'
import BotChatFailed from './bot-chat-failed'
import BotChatThread from './bot-chat-thread'
import type { BotChatOpenedProps } from '../../types'

const BotChatOpened = ({ address, onRetry }: BotChatOpenedProps) => {
  const leading = useChatLeading()
  const { id, ready, failed } = useOpenChat(address)
  const [settled, setSettled] = useState(false)
  const bot = useBot((id ?? address) as BotId).data
  const navigation = useNavigation()
  useEffect(() => navigation.addListener(TRANSITION_END_EVENT as never, () => setSettled(true)), [navigation])

  if (id && !failed && (settled || ready)) return <BotChatThread id={id} ready={ready} />
  return (
    <View style={styles.flex}>
      <HeaderPill leading={leading} botId={bot?.id} name={bot?.name} kind={bot?.kind} color={botColorOf(bot)} />
      {failed ? <BotChatFailed onRetry={onRetry} /> : null}
    </View>
  )
}

const styles = StyleSheet.create(() => ({
  flex: { flex: 1 },
}))

export default BotChatOpened
