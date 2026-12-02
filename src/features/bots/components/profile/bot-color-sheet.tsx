import { useState } from 'react'
import { View } from 'react-native'
import { Button, Sheet, Text } from '@/shared/components'
import { StyleSheet } from 'react-native-unistyles'
import { useSetBotColor } from '../../api/hooks'
import { BOT_COLORS, COLOR_TITLE, DONE_LABEL, COLOR_SHEET_ROW_SIZE, BOT_COLOR_SHEET_LAYOUT } from '../../constants'
import { useBotErrorToast } from '../../hooks'
import type { BotColor, BotColorSheetProps } from '../../types'
import ColorRow from './color-row'
import { spacing } from '@/theme'

const BotColorSheet = ({ bot, onClose }: BotColorSheetProps) => {
  const { setColor, isPending } = useSetBotColor({ onError: useBotErrorToast() })
  const [picked, setPicked] = useState<BotColor>(bot.color)
  const apply = async () => {
    try {
      await setColor(bot, picked)
      onClose()
    } catch {
      setPicked(bot.color)
    }
  }
  return (
    <Sheet gap={spacing[4]}>
      <Text v="h3" accessibilityRole="header" style={styles.title}>
        {COLOR_TITLE}
      </Text>
      <View accessibilityRole="radiogroup" accessibilityLabel={COLOR_TITLE} style={styles.rows}>
        <ColorRow colors={BOT_COLORS.slice(0, COLOR_SHEET_ROW_SIZE)} start={0} picked={picked} onPick={setPicked} />
        <ColorRow colors={BOT_COLORS.slice(COLOR_SHEET_ROW_SIZE)} start={COLOR_SHEET_ROW_SIZE} picked={picked} onPick={setPicked} />
      </View>
      <Button label={DONE_LABEL} pending={isPending} onPress={() => void apply()} style={styles.done} />
    </Sheet>
  )
}

const styles = StyleSheet.create((theme) => ({
  title: { textAlign: 'center' },
  rows: { gap: BOT_COLOR_SHEET_LAYOUT.rowsGap },
  done: { marginTop: theme.spacing[1] },
}))

export default BotColorSheet
