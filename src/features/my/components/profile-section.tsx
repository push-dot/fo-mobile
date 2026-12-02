import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { PROFILE_TAB_COPY, PROFILE_SECTION_LAYOUT } from '../constants'
import type { ProfileSectionProps } from '../types'

const ProfileSection = ({ title, onEdit, gap, children }: ProfileSectionProps) => (
  <View style={styles.section(gap)}>
    <View style={styles.head}>
      <Text v="h3" accessibilityRole="header">
        {title}
      </Text>
      <Pressable accessibilityRole="button" accessibilityLabel={`${title} ${PROFILE_TAB_COPY.edit}`} onPress={onEdit} style={styles.edit}>
        <Icon name="edit" size={PROFILE_SECTION_LAYOUT.editIconSize} color="t3" />
      </Pressable>
    </View>
    {children}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  section: (gap: number) => ({ paddingHorizontal: theme.spacing[5], gap }),
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  edit: { width: PROFILE_SECTION_LAYOUT.editWidth, height: PROFILE_SECTION_LAYOUT.editHeight, margin: PROFILE_SECTION_LAYOUT.editMargin, alignItems: 'center', justifyContent: 'center' },
}))

export default ProfileSection
