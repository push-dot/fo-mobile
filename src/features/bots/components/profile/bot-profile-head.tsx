import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Mascot, Text } from '@/shared/components'
import { useXlBoardText } from '@/shared/hooks/use-xl-chrome'
import { PROFILE_HEAD, BOT_PROFILE_HEAD_LAYOUT } from '../../constants'
import type { BotProfileHeadProps } from '../../types'

const BotProfileHead = ({ name, color, sub }: BotProfileHeadProps) => {
  const xl = useXlBoardText()
  const size = PROFILE_HEAD[xl ? 'xl' : 'regular']
  return (
    <View style={styles.head}>
      <View style={styles.headMascot}>
        <Mascot size={size.mascot} color={color} motion={{ mode: 'still' }} />
      </View>
      <Text weight="800" numberOfLines={BOT_PROFILE_HEAD_LAYOUT.textNumberOfLines} allowFontScaling={xl ? false : undefined} style={styles.name(size.name, size.nameLine)}>
        {name}
      </Text>
      {sub ? (
        <Text color="t3" numberOfLines={1} allowFontScaling={xl ? false : undefined} style={styles.sub(size.sub, size.subLine)}>
          {sub}
        </Text>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  head: { alignItems: 'center', gap: theme.spacing[1], paddingTop: theme.spacing[1], paddingHorizontal: BOT_PROFILE_HEAD_LAYOUT.headPaddingHorizontal, paddingBottom: theme.spacing[5] },
  headMascot: { marginBottom: BOT_PROFILE_HEAD_LAYOUT.headMascotMarginBottom },
  name: (fontSize: number, lineHeight: number) => ({ textAlign: 'center', maxWidth: BOT_PROFILE_HEAD_LAYOUT.nameMaxWidth, fontSize, lineHeight }),
  sub: (fontSize: number, lineHeight: number) => ({ textAlign: 'center', fontSize, lineHeight }),
}))

export default BotProfileHead
