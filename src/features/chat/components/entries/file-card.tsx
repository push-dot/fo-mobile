import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, Text } from '@/shared/components'
import { shareMessage } from '@/shared/infrastructure'
import { displayName } from '@/shared/utils'
import { useOpenArtifact } from '../../hooks'
import { ENTRY_COPY, FILE_CARD_LAYOUT, PERCENT_MAX } from '../../constants'
import type { FileCardProps } from '../../types'
import { fileDone } from '../../utils/entries'
import Appear from '../motion'
import ShareButton from './share-button'

const FileCard = ({ item }: FileCardProps) => {
  const open = useOpenArtifact()
  const share = () => (item.url ? open.mutate({ url: item.url, name: item.name }) : void shareMessage({ message: item.name, title: item.name }))
  const done = fileDone(item.progress)
  return (
    <Appear>
      <View style={styles.surface}>
        <View style={styles.file}>
          <Text v="b2" weight="700" numberOfLines={1}>
            {displayName(item.name)}
          </Text>
          {!done ? (
            <View style={styles.track}>
              <View style={styles.bar(item.progress ?? 0)} />
            </View>
          ) : item.meta ? (
            <Text v="c1" color="t3">
              {item.meta}
            </Text>
          ) : null}
        </View>
        {item.preview ? <Button label={ENTRY_COPY.preview} variant="secondary" size="sm" onPress={share} /> : null}
        {done ? <ShareButton onPress={share} /> : null}
      </View>
    </Appear>
  )
}

const styles = StyleSheet.create((theme) => ({
  surface: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], padding: FILE_CARD_LAYOUT.surfacePadding, borderRadius: theme.radius.lg, borderBottomLeftRadius: theme.radius.xs, backgroundColor: theme.colors.fill },
  file: { flex: 1, minWidth: 0, gap: theme.spacing[1] },
  track: { height: FILE_CARD_LAYOUT.trackHeight, borderRadius: FILE_CARD_LAYOUT.trackBorderRadius, backgroundColor: theme.colors.fill2, overflow: 'hidden' },
  bar: (progress: number) => ({ width: `${progress * PERCENT_MAX}%` as const, height: '100%', backgroundColor: theme.colors.ac }),
}))

export default FileCard
