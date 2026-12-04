import { Platform, Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { displayName } from '@/shared/utils'
import { DOCS_TAB_COPY, PERCENT, UPLOAD_CANCEL_HIT, UPLOAD_PROGRESS_HEIGHT, UPLOAD_ROW_LAYOUT } from '../constants'
import type { UploadRowProps } from '../types'
import { uploadPercent, uploadSizeLine } from '../utils'
import Row from './row'

const UploadRow = ({ upload, onCancel }: UploadRowProps) => (
  <Row>
    <View style={styles.upload}>
      <Text v="b1" weight="700" numberOfLines={1}>
        {displayName(upload.name)}
      </Text>
      <View accessibilityRole="progressbar" accessibilityLabel={DOCS_TAB_COPY.uploading} accessibilityValue={{ min: 0, max: PERCENT, now: uploadPercent(upload) }} style={styles.progress}>
        <View style={styles.fill(upload.progress)} />
      </View>
      <Text v="c1" color="t3">
        {DOCS_TAB_COPY.uploading} · {uploadSizeLine(upload)}
      </Text>
    </View>
    <Pressable accessibilityRole="button" accessibilityLabel={DOCS_TAB_COPY.cancel} onPress={onCancel} style={styles.cancel}>
      <Icon name="x" size={UPLOAD_ROW_LAYOUT.xIconSize} color="t3" />
    </Pressable>
  </Row>
)

const styles = StyleSheet.create((theme) => ({
  upload: { flex: 1, minWidth: 0, gap: theme.spacing[2] },
  progress: { height: UPLOAD_PROGRESS_HEIGHT, borderRadius: theme.radius.pill, backgroundColor: theme.colors.fill2, overflow: 'hidden' },
  fill: (progress: number) => ({
    width: `${progress * PERCENT}%`,
    height: '100%',
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.ac,
  }),
  cancel: {
    width: UPLOAD_CANCEL_HIT,
    height: UPLOAD_CANCEL_HIT,
    borderRadius: UPLOAD_CANCEL_HIT / 2,
    backgroundColor: Platform.OS === 'ios' ? theme.colors.fill : undefined,
    alignItems: 'center',
    justifyContent: 'center',
  },
}))

export default UploadRow
