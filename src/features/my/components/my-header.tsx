import { router } from 'expo-router'
import { GlassButton, NativeTopBar, Text, type GlassAction } from '@/shared/components'
import { ROUTES } from '@/shared/navigation/routes'
import { useUnreadOffers } from '../api/hooks'
import { HEADER_COPY, MY_ROUTES, ACTION_ICON } from '../constants'
import { offersLabel } from '../utils'

const MyHeader = () => {
  const { data: unread = 0 } = useUnreadOffers()
  const offers: GlassAction = { icon: ACTION_ICON.offers, label: offersLabel(unread, HEADER_COPY.offers), badge: unread, onPress: () => router.push(MY_ROUTES.offers) }
  const settings: GlassAction = { icon: ACTION_ICON.settings, label: HEADER_COPY.settings, onPress: () => router.push(ROUTES.settings) }
  return (
    <NativeTopBar
      transparent
      separate
      actions={[offers, settings]}
      left={
        <Text v="h1" accessibilityRole="header">
          {HEADER_COPY.title}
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
