import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { ContextMenu, Mascot, Text } from '@/shared/components'
import { HERO_NAME, BOT_HOME_HERO_LAYOUT } from '../../constants'
import type { BotHomeHeroProps } from '../../types'
import { heroLabel } from '../../utils'
import BotHomePreview from './bot-home-preview'

const BotHomeHero = ({ chrome, motion, row, actions, onPress }: BotHomeHeroProps) => {
  const content = (
    <View style={styles.wrap}>
      <Mascot size={chrome.hero} state={row.mascot} color="push" motion={motion} />
      <View style={styles.nameRow}>
        <Text allowFontScaling={chrome.noScale} weight="700" style={styles.name(chrome.heroNameSize, chrome.heroNameLine)}>
          {HERO_NAME}
        </Text>
        {row.unreadDot ? <View style={styles.dot} /> : null}
      </View>
    </View>
  )
  if (actions.length === 0) {
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={heroLabel(row.unreadDot)} onPress={onPress}>
        {content}
      </Pressable>
    )
  }
  return (
    <ContextMenu actions={actions} accessibilityLabel={heroLabel(row.unreadDot)} onPress={onPress} preview={<BotHomePreview row={row} />}>
      {content}
    </ContextMenu>
  )
}

const styles = StyleSheet.create((theme) => ({
  wrap: { alignItems: 'center', paddingTop: BOT_HOME_HERO_LAYOUT.wrapPaddingTop, paddingHorizontal: BOT_HOME_HERO_LAYOUT.wrapPaddingHorizontal, paddingBottom: BOT_HOME_HERO_LAYOUT.wrapPaddingBottom },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: BOT_HOME_HERO_LAYOUT.nameRowGap, marginTop: BOT_HOME_HERO_LAYOUT.nameRowMarginTop },
  name: (fontSize: number, lineHeight: number) => ({ fontSize, lineHeight }),
  dot: { width: BOT_HOME_HERO_LAYOUT.dotWidth, height: BOT_HOME_HERO_LAYOUT.dotHeight, borderRadius: BOT_HOME_HERO_LAYOUT.dotBorderRadius, backgroundColor: theme.colors.ac },
}))

export default BotHomeHero
