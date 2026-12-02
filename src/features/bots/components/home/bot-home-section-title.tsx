import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import type { HomeChrome, BotHomeSectionTitleProps } from '../../types'
import { BOT_HOME_SECTION_TITLE_LAYOUT } from '../../constants'

const BotHomeSectionTitle = ({ text, gap, chrome }: BotHomeSectionTitleProps) => (
  <Text allowFontScaling={chrome.noScale} weight="700" color="t3" style={[styles.sect(chrome), gap && styles.gap]}>
    {text}
  </Text>
)

const styles = StyleSheet.create((theme) => ({
  sect: (c: HomeChrome) => ({ fontSize: c.sectSize, lineHeight: c.sectLine, paddingTop: BOT_HOME_SECTION_TITLE_LAYOUT.sectPaddingTop, paddingBottom: theme.spacing[1], paddingHorizontal: theme.spacing[5] }),
  gap: { paddingTop: BOT_HOME_SECTION_TITLE_LAYOUT.gapPaddingTop },
}))

export default BotHomeSectionTitle
