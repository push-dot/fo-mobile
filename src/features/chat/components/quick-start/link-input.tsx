import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { QS_COPY, LINK_INPUT_LAYOUT } from '../../constants'
import { withoutScheme } from '../../utils/quick-start-form'
import LinkField from './link-field'
import type { LinkInputProps } from '../../types'

const LinkInput = ({ url, setUrl, clip }: LinkInputProps) => (
  <>
    <LinkField value={url} onChangeText={setUrl} />
    {clip && url !== clip ? (
      <Pressable accessibilityRole="button" accessibilityLabel={QS_COPY.paste} onPress={() => setUrl(clip)} style={styles.paste}>
        <Icon name="copy" size={LINK_INPUT_LAYOUT.copyIconSize} color="t1" />
        <View style={styles.grow}>
          <Text v="c2" weight="700" color="t1">
            {QS_COPY.copiedLink}
          </Text>
          <Text v="b2" numberOfLines={1}>
            {withoutScheme(clip)}
          </Text>
        </View>
        <Text v="b2" weight="700" color="t1">
          {QS_COPY.paste}
        </Text>
      </Pressable>
    ) : null}
  </>
)

const styles = StyleSheet.create((theme) => ({
  paste: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], paddingVertical: theme.spacing[3], paddingHorizontal: theme.spacing[4], borderRadius: theme.radius.md, backgroundColor: theme.colors.acSoft },
  grow: { flex: 1, minWidth: 0 },
}))

export default LinkInput
