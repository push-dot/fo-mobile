import { router } from 'expo-router'
import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { displayName } from '@/shared/utils'
import { materialDetailPath } from '@/shared/navigation/routes'
import { SOURCES_LABEL, BOT_SOURCES_LAYOUT } from '../../constants'
import FindText from '../header/find-text'
import Marked from '../header/marked'
import type { BotSourcesProps } from '../../types'

const BotSources = ({ itemId, sources, xl }: BotSourcesProps) => (
  <View style={styles.sources}>
    <Text v="c1" color="t2" allowFontScaling={!xl} style={styles.small}>
      {SOURCES_LABEL}
    </Text>
    {sources.map((source) => (
      <Pressable key={`${source.kind}-${source.id}`} accessibilityRole="link" onPress={() => router.push(materialDetailPath(source.kind, source.id))}>
        <FindText itemId={`${itemId}:source`} v="c1" allowFontScaling={!xl} style={[styles.small, styles.underline, styles.deco]}>
          <Marked text={displayName(source.title)} itemId={`${itemId}:source`} />
        </FindText>
      </Pressable>
    ))}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  small: { fontSize: BOT_SOURCES_LAYOUT.smallFontSize, lineHeight: BOT_SOURCES_LAYOUT.smallLineHeight },
  underline: { textDecorationLine: 'underline' },
  deco: { textDecorationColor: theme.colors.deco },
  sources: { flexDirection: 'row', flexWrap: 'wrap', columnGap: BOT_SOURCES_LAYOUT.sourcesColumnGap, rowGap: BOT_SOURCES_LAYOUT.sourcesRowGap },
}))

export default BotSources
