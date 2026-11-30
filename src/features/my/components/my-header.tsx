import { router } from 'expo-router'
import { GlassButton, NativeTopBar, Text, type GlassAction } from '@/shared/components'
import { useUnreadOffers } from '../api/hooks'

const MyHeader = () => {
  const { data: unread = 0 } = useUnreadOffers()
  const offers: GlassAction = { icon: 'inbox', label: unread ? `받은 제안 ${unread}개` : '제안함', badge: unread, onPress: () => router.push('/offers') }
  const settings: GlassAction = { icon: 'gear', label: '설정', onPress: () => router.push('/settings') }
  return (
    <NativeTopBar
      transparent
      separate
      actions={[offers, settings]}
      left={
        <Text v="h1" accessibilityRole="header">
          마이
        </Text>
      }
      right={
        <>
          <GlassButton actions={[offers]} />
          <GlassButton actions={[settings]} />
        </>
      }
    />
  )
}

export default MyHeader
