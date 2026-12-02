import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Mascot, Text, WordClampText } from '@/shared/components'
import { NAME_PLACEHOLDER, NEW_PREVIEW, NEW_PREVIEW_SUB, NEW_PREVIEW_SUB_LINE, BOT_PREVIEW_LAYOUT } from '../../constants'
import type { BotPreviewProps } from '../../types'

const BotPreview = ({ color, posting, creating, xl }: BotPreviewProps) => {
  const name = posting?.company
  return (
    <View style={styles.preview}>
      <Mascot size={NEW_PREVIEW} color={color} state={creating ? 'work' : 'idle'} motion={{ mode: creating ? 'animate' : 'still' }} />
      <WordClampText
        lines={BOT_PREVIEW_LAYOUT.wordClampTextLines}
        ellipsis="hang"
        weight={name ? '800' : '700'}
        color={name ? 't1' : 't3'}
        allowFontScaling={!xl}
        wrapperStyle={styles.previewNameWrap}
        style={styles.previewName}
      >
        {name ?? NAME_PLACEHOLDER}
      </WordClampText>
      {posting ? (
        <Text color="t3" allowFontScaling={!xl} style={styles.previewSub}>
          {posting.title}
        </Text>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  preview: { marginTop: 'auto', alignItems: 'center', gap: theme.spacing[2], paddingTop: BOT_PREVIEW_LAYOUT.previewPaddingTop, paddingHorizontal: theme.spacing[6] },
  previewNameWrap: { width: '100%', maxWidth: BOT_PREVIEW_LAYOUT.previewNameWrapMaxWidth, alignItems: 'center' },
  previewName: { fontSize: BOT_PREVIEW_LAYOUT.previewNameFontSize, lineHeight: BOT_PREVIEW_LAYOUT.previewNameLineHeight, textAlign: 'center' },
  previewSub: { fontSize: NEW_PREVIEW_SUB, lineHeight: NEW_PREVIEW_SUB_LINE, textAlign: 'center' },
}))

export default BotPreview
