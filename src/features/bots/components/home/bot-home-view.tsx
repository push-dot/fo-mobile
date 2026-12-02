import { LegendList } from '@legendapp/list/react-native'
import { Platform, View } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { XlBoardChrome } from '@/shared/components'
import { useKeyboardHeight } from '@/shared/hooks/use-keyboard-height'
import { useXlBoardText } from '@/shared/hooks/use-xl-chrome'
import { useColors } from '@/theme'
import { HOME_ROW_ESTIMATE, HOME_SCROLL_THROTTLE, HOME_VIEWABILITY, LIST_BOTTOM, BOT_HOME_VIEW_LAYOUT } from '../../constants'
import { useBotHome } from '../../hooks'
import type { BotHomeViewProps } from '../../types'
import { accountLabel, barLift, botRow, homeChrome, homeMenuActions, rowMotion } from '../../utils'
import BotHomeBar from './bot-home-bar'
import BotHomeError from './bot-home-error'
import BotHomeHeader from './bot-home-header'
import BotHomeHero from './bot-home-hero'
import BotHomeListRow from './bot-home-list-row'
import BotHomeLoading from './bot-home-loading'
import BotHomeSearch from './bot-home-search'

const BotHomeView = ({ live, local, account, renderAvatar, onForget }: BotHomeViewProps) => {
  const c = useColors()
  const insets = useSafeAreaInsets()
  const keyboard = useKeyboardHeight()
  const xl = useXlBoardText()
  const chrome = homeChrome(xl)
  const ios = Platform.OS === 'ios'
  const { list, bots, home, push, found, search, scroll, run, openChat, openNew, openMessage, openAccount, openMaterials } = useBotHome({ live, onForget })
  const { searching, text, q, setText, closeSearch } = search
  const now = new Date()
  const top = insets.top + chrome.header
  const lift = barLift(keyboard, ios)

  return (
    <XlBoardChrome>
      <View style={styles.screen}>
        <BotHomeHeader
          chrome={chrome}
          topInset={insets.top}
          label={accountLabel(account.name, account.plan)}
          avatar={renderAvatar(chrome.avatar)}
          onAccount={openAccount}
          onNew={() => void openNew()}
          scrolled={scroll.scrolled}
          hideNew={searching && !ios}
        />
        {searching ? (
          <BotHomeSearch
            query={q}
            hint={text.trim() === ''}
            data={found.data}
            pending={found.isLoading}
            local={local}
            now={now}
            chrome={chrome}
            top={insets.top + chrome.searchTop}
            bottom={lift + chrome.control}
            bots={bots ?? []}
            onOpenBot={openChat}
            onOpenMessage={openMessage}
          />
        ) : list.isLoading && !bots ? (
          <BotHomeLoading chrome={chrome} top={top} />
        ) : (
          <LegendList
            data={home.companies}
            keyExtractor={(bot) => bot.id}
            renderItem={({ item, index }) => <BotHomeListRow bot={item} activity={local[item.id]} now={now} chrome={chrome} index={index} onMenu={run} onOpen={openChat} />}
            recycleItems
            estimatedItemSize={HOME_ROW_ESTIMATE}
            contentContainerStyle={styles.list(top)}
            keyboardDismissMode="on-drag"
            viewabilityConfig={HOME_VIEWABILITY}
            onScroll={(e) => scroll.setScrolled(e.nativeEvent.contentOffset.y > 0)}
            scrollEventThrottle={HOME_SCROLL_THROTTLE}
            ListHeaderComponent={
              <View>
                {push ? (
                  <BotHomeHero chrome={chrome} motion={rowMotion(0, false)} row={botRow(push, local[push.id], now)} actions={homeMenuActions(push, run)} onPress={() => openChat(push)} />
                ) : null}
                {list.isError && !bots ? <BotHomeError onRetry={list.refetch} /> : null}
              </View>
            }
          />
        )}
        {ios && keyboard > 0 ? null : (
          <LinearGradient
            pointerEvents="none"
            colors={ios ? [`${c.bg}00`, `${c.bg}B3`, `${c.bg}EB`] : [`${c.bg}00`, c.bg, c.bg]}
            locations={ios ? [0, BOT_HOME_VIEW_LAYOUT.linearGradientLocationsIos, 1] : [0, BOT_HOME_VIEW_LAYOUT.linearGradientLocations, 1]}
            style={styles.fade(keyboard > 0 && !ios ? lift : 0)}
          />
        )}
        <BotHomeBar
          chrome={chrome}
          lift={lift}
          searching={searching}
          query={text}
          onSearch={() => closeSearch(true)}
          onMaterials={openMaterials}
          onChange={setText}
          onClose={() => closeSearch(false)}
        />
      </View>
    </XlBoardChrome>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  list: (paddingTop: number) => ({ paddingTop, paddingBottom: LIST_BOTTOM }),
  fade: (bottom: number) => ({ position: 'absolute', left: 0, right: 0, bottom, height: Platform.OS === 'ios' ? BOT_HOME_VIEW_LAYOUT.fadeHeightIos : BOT_HOME_VIEW_LAYOUT.fadeHeight, zIndex: BOT_HOME_VIEW_LAYOUT.fadeZIndex }),
}))

export default BotHomeView
