import { Stack, router, useNavigation, type NativeStackHeaderItem } from 'expo-router'
import { useHeaderHeight } from 'expo-router/react-navigation'
import { Platform, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { type BotId } from '@/features/bots'
import { GlassButton, TopBar, headerActionItems, nativeBarItems, nativeHeaderOptions, type GlassAction } from '@/shared/components'
import { useXlChrome } from '@/shared/hooks/use-xl-chrome'
import { useColors } from '@/theme'
import { botProfilePath, ROUTES } from '@/shared/navigation/routes'
import { BACK_LABEL, HEADER_PILL_COPY, HEADER_PILL_ICONS, CHAT_ACTION_ICONS } from '../constants'
import { useBotHeaderMenu, useLeaveChat } from '../hooks'
import type { ChatLeading, HeaderPillProps } from '../types'
import HeaderNameButton from './header-pill/header-name-button'
import HeaderPillGlass from './header-pill/header-pill-glass'

const toBotHome = () => router.replace(ROUTES.botHome)

const HeaderPill = ({ botId, name, kind, color = 'push', light = 'none', leading = 'back', onFind }: HeaderPillProps) => {
  const ios = Platform.OS === 'ios'
  const { xl, button } = useXlChrome()
  const c = useColors()
  const headerHeight = useHeaderHeight()
  const navigation = useNavigation()
  const leave = useLeaveChat()
  const menu = useBotHeaderMenu({ botId, name, kind, onFind })
  const nameButton =
    name && botId ? (
      <HeaderNameButton name={name} color={color} light={light} xl={xl} height={button} filled={!ios} onPress={() => router.push(botProfilePath(botId as BotId))} />
    ) : undefined
  const more: GlassAction | undefined = menu ? { icon: CHAT_ACTION_ICONS.more, label: HEADER_PILL_COPY.more, menu } : undefined
  if (nativeBarItems) {
    const canBack = navigation.canGoBack()
    const nativeLeft: Record<ChatLeading, NativeStackHeaderItem[]> = {
      botHome: [{ type: 'button', label: HEADER_PILL_COPY.botHome, icon: { type: 'sfSymbol', name: HEADER_PILL_ICONS.botHome }, onPress: toBotHome }],
      back: canBack ? [] : [{ type: 'button', label: BACK_LABEL, icon: { type: 'sfSymbol', name: HEADER_PILL_ICONS.back }, onPress: leave }],
      none: [],
    }
    const leftItems = nativeLeft[leading]
    return (
      <>
        <Stack.Screen
          options={{
            ...nativeHeaderOptions(c),
            headerBackVisible: leading === 'back' && canBack,
            headerTitle: nameButton
              ? () => (
                  <HeaderPillGlass xl={xl} height={button}>
                    {nameButton}
                  </HeaderPillGlass>
                )
              : undefined,
            unstable_headerLeftItems: leftItems.length ? () => leftItems : undefined,
            unstable_headerRightItems: more ? () => headerActionItems([more], c, true) ?? [] : undefined,
          }}
        />
        <View style={styles.spacer(headerHeight)} />
      </>
    )
  }
  const back: Record<ChatLeading, (() => void) | undefined> = { back: leave, botHome: toBotHome, none: undefined }
  return (
    <TopBar
      backdrop="translucent"
      variant="tall"
      onBack={back[leading]}
      back={leading === 'botHome' ? { icon: CHAT_ACTION_ICONS.menu, label: HEADER_PILL_COPY.botHome } : undefined}
      reserveBack={leading === 'none'}
      left={
        nameButton && ios ? (
          <HeaderPillGlass xl={xl} height={button}>
            {nameButton}
          </HeaderPillGlass>
        ) : (
          nameButton
        )
      }
      right={more ? <GlassButton circle actions={[more]} /> : undefined}
    />
  )
}

const styles = StyleSheet.create(() => ({
  spacer: (height: number) => ({ height }),
}))

export default HeaderPill
