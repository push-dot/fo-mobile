import { Redirect, useIsFocused } from 'expo-router'
import { BotHomeView, botChatInstantPath } from '@/features/bots'
import { useChatAccount, useForgetChat, useLocalActivity, useMe } from '@/features/chat'
import { useNeedsReferenceConsent } from '@/features/consent'
import { Avatar } from '@/features/my'

const BotHomeScreen = () => {
  const focused = useIsFocused()
  const me = useMe()
  const account = useChatAccount(focused)
  const local = useLocalActivity()
  const forget = useForgetChat()
  if (useNeedsReferenceConsent()) return <Redirect href={botChatInstantPath('push')} />
  return (
    <BotHomeView
      live={focused}
      local={local}
      account={{ name: me.name, plan: account.data?.plan }}
      renderAvatar={(size) => <Avatar name={me.name} url={me.avatarUrl} size={size} />}
      onForget={forget}
    />
  )
}

export default BotHomeScreen
