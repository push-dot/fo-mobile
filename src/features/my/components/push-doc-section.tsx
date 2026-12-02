import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { spacing } from '@/theme'
import { PROFILE_TAB_COPY, PUSH_DOC_SECTION_LAYOUT } from '../constants'
import type { PushDocSectionProps } from '../types'

const PushDocSection = ({ title, onEdit, gap = spacing[2], children }: PushDocSectionProps) => (
  <View style={styles.section(gap)}>
    <View style={styles.head}>
      <Text v="h3" accessibilityRole="header">
        {title}
      </Text>
      {onEdit ? (
        <Pressable accessibilityRole="button" accessibilityLabel={`${title} ${PROFILE_TAB_COPY.edit}`} onPress={onEdit} style={styles.edit}>
          <Icon name="edit" size={PUSH_DOC_SECTION_LAYOUT.editIconSize} color="t3" />
        </Pressable>
      ) : null}
    </View>
    {children}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  section: (gap: number) => ({ paddingHorizontal: theme.spacing[5], gap }),
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  edit: { width: PUSH_DOC_SECTION_LAYOUT.editWidth, height: PUSH_DOC_SECTION_LAYOUT.editHeight, margin: PUSH_DOC_SECTION_LAYOUT.editMargin, alignItems: 'center', justifyContent: 'center' },
}))

export default PushDocSection
